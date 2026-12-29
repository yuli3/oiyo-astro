"use client";

/**
 * 우리의 지도 그림(A1~A6)이 함께 쓰는 PixiJS 무대.
 *
 * - **지연 로드.** pixi.js 는 무겁다. 무대가 화면에 들어올 때 처음 import 한다.
 *   초기 페이로드에 넣지 않는다.
 * - **감축 선호.** 움직임을 줄여 달라면 시간을 정지 장면에 묶는다(알갱이·별이
 *   움직이지 않는다). 그림이 싣는 정보(막힌 자리, 누가 부푸나)는 정지 장면에도
 *   남도록 각 그림이 짠다. 누르면 바뀌는 그림을 위해 드물게 다시 그린다.
 * - **화면 밖이면 멈춘다.** 스크롤로 벗어난 무대는 프레임을 돌리지 않는다.
 *
 * draw 는 매 프레임 (무대, 초) 를 받는다. 장면은 draw 가 스스로 만들고 지운다.
 */
import { useEffect, useRef, type RefObject } from "react";

import { useReducedMotion } from "@/hooks/useMotion";

import type { Application } from "pixi.js";

export type PixiModule = typeof import("pixi.js");

export interface PixiScene {
  /** 첫 프레임 전에 한 번. 장면 객체를 만들어 돌려준다. */
  setup: (app: Application, pixi: PixiModule) => void;
  /** 매 프레임. t 는 시작 후 초, size 는 CSS 픽셀 한 변 */
  frame: (t: number, size: { width: number; height: number }) => void;
}

/** 감축 선호일 때 그리는 정지 장면의 시각. 흐름이 한 바퀴 돌아 자리 잡은 뒤다. */
const STILL_AT = 6;

export function usePixiStage(host: RefObject<HTMLDivElement | null>, scene: () => PixiScene, deps: unknown[]): void {
  const reduce = useReducedMotion();
  const sceneRef = useRef(scene);
  sceneRef.current = scene;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let app: Application | null = null;
    let disposed = false;
    let visible = false;
    let started = 0;
    let current: PixiScene | null = null;

    const size = () => ({ width: el.clientWidth, height: el.clientHeight });
    const tick = () => {
      if (!app || !current) return;
      current.frame((performance.now() - started) / 1000, size());
    };

    const boot = async () => {
      const pixi = await import("pixi.js");
      if (disposed) return;
      // 2026-12-14: 그리는 방식을 2D 캔버스로 바꿨다. 한 페이지에 무대가 여섯이고
      // 사람을 넣을 때마다 전부 다시 만드는데, WebGL 은 무대마다 GPU 컨텍스트를
      // 하나씩 쓴다. 휴대폰 브라우저는 그 개수를 제한하고 오래된 것부터 버려서
      // 검은 상자만 남는 것으로 보인다(휴대폰에서 그림이 안 보인다는 신고, 데스크톱 재현 불가). 2D 캔버스는 개수 제한도,
      // 잃어버릴 컨텍스트도 없다. 장면은 점·선·글자뿐이라 결과가 같다.
      // 2D 가 실패하는 환경이면 WebGL 로 한 번 더 시도한다.
      const options = {
        resizeTo: el,
        backgroundAlpha: 0,
        antialias: true,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
      };
      let instance = new pixi.Application();
      try {
        await instance.init({ ...options, preference: ["canvas", "webgl"] });
      } catch {
        instance = new pixi.Application();
        try {
          await instance.init({ ...options, preference: "webgl" });
        } catch {
          // 둘 다 안 되면 빈 검은 상자를 남기지 않는다.
          el.dataset.stageFailed = "true";
          return;
        }
      }
      if (disposed) {
        instance.destroy(true, { children: true });
        return;
      }
      app = instance;
      // 분위기 그림이라 초당 30장이면 충분하다. 한 페이지에 무대가 다섯이라
      // 60장으로 돌리면 휴대폰 배터리와 스크롤이 먼저 상한다.
      instance.ticker.maxFPS = 30;
      instance.canvas.setAttribute("aria-hidden", "true");
      instance.canvas.style.display = "block";
      el.appendChild(instance.canvas);
      current = sceneRef.current();
      current.setup(instance, pixi);
      started = performance.now();
      if (reduce) {
        // 시간을 정지 장면(STILL_AT)에 묶은 채 드물게만 다시 그린다. 멈춰 버리면
        // 별자리 선 초점처럼 누르면 바뀌는 그림이 따라오지 못한다.
        instance.ticker.maxFPS = 8;
        instance.ticker.add(() => current?.frame(STILL_AT, size()));
      } else {
        instance.ticker.add(tick);
      }
      if (!visible) instance.ticker.stop();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !app && !disposed) void boot();
      if (app) {
        if (visible) app.ticker.start();
        else app.ticker.stop();
      }
    }, { rootMargin: "120px" });
    observer.observe(el);

    return () => {
      disposed = true;
      observer.disconnect();
      if (app) {
        app.destroy(true, { children: true });
        app = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, ...deps]);
}
