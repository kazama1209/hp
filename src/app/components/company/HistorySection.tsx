'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Title, Text } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

type Step = { title: string; desc: string };

// 12ステップのダミー
const STEPS: Step[] = Array.from({ length: 12 }, (_, i) => ({
  title: `Stage ${i + 1}`,
  desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor',
}));

// 強調ステージ（1始まり）
const HIGHLIGHT = new Set<number>([5, 11]);

// 行配分（上:4 / 中:5 / 下:3）
const ROWS = [4, 5, 3] as const;

// 見た目用定数
const DOT_R = 12;
const NUMBER_OFFSET = 12;
const LINE_COLOR = '#E9EEF5';
const DOT_STROKE = '#15346B';
const DOT_FILL_HIGHLIGHT = '#15346B';
const TITLE_COLOR = '#0B162B';

export default function HistorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  // 下の余白確保
  const CORE_HEIGHT = 380;   // ライン・丸の高さ
  const LABEL_OFFSET = 20;   // 丸→ラベル距離
  const LABEL_H = 72;        // ラベル高さ想定
  const height = CORE_HEIGHT + LABEL_OFFSET + LABEL_H;

  const TOP_PAD = 32;
  const paddingX = 56;
  const cornerR = 64;

  useEffect(() => {
    const ro = new ResizeObserver((entries) => setWidth(entries[0].contentRect.width));
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // 行Y
  const ROW_GAP = (CORE_HEIGHT - TOP_PAD * 2) / 2;
  const yTop = TOP_PAD;
  const yMid = TOP_PAD + ROW_GAP;
  const yBot = TOP_PAD + ROW_GAP * 2;

  // --- 余韻の線：上段の左側、下段の右側にだけ tail を入れる ---
  const tailLen = Math.max(40, Math.min(120, (width - paddingX * 2) * 0.08)); // レスポンシブ

  // X 座標（left/right のインセットに対応）
  const [topXs, midXs, botXs] = useMemo(() => {
    const xsRow = (count: number, ltr: boolean, leftInset = 0, rightInset = 0) => {
      const L = paddingX + leftInset;
      const R = width - paddingX - rightInset;
      const span = count > 1 ? (R - L) / (count - 1) : 0;
      const arr = Array.from({ length: count }, (_, i) => L + i * span);
      return ltr ? arr : arr.reverse();
    };

    // 上段: 左だけ tail、 中段: そのまま、 下段: 右だけ tail
    const top = xsRow(ROWS[0], true, tailLen, 0);
    const mid = xsRow(ROWS[1], false, 0, 0);
    const bot = xsRow(ROWS[2], true, 0, tailLen);

    return [top, mid, bot];
  }, [width, paddingX, tailLen]);

  // 蛇行ライン（見た目そのままのベジェ）
  const pathD = useMemo(() => {
    const xL = paddingX, xR = width - paddingX;
    const dTop = `M ${xL} ${yTop} L ${xR} ${yTop}`;
    const dRight = `M ${xR} ${yTop} C ${xR + cornerR} ${yTop + 10}, ${xR + cornerR} ${yMid - 10}, ${xR} ${yMid}`;
    const dMid = `M ${xR} ${yMid} L ${xL} ${yMid}`;
    const dLeft = `M ${xL} ${yMid} C ${xL - cornerR} ${yMid + 10}, ${xL - cornerR} ${yBot - 10}, ${xL} ${yBot}`;
    const dBot = `M ${xL} ${yBot} L ${xR} ${yBot}`;
    return [dTop, dRight, dMid, dLeft, dBot].join(' ');
  }, [width, yTop, yMid, yBot, paddingX, cornerR]);

  // ノード位置
  const nodePoints = useMemo(() => {
    const a = topXs.map((x) => ({ x, y: yTop }));
    const b = midXs.map((x) => ({ x, y: yMid }));
    const c = botXs.map((x) => ({ x, y: yBot }));
    return [...a, ...b, ...c];
  }, [topXs, midXs, botXs, yTop, yMid, yBot]);

  const stepsTop = STEPS.slice(0, ROWS[0]);
  const stepsMid = STEPS.slice(ROWS[0], ROWS[0] + ROWS[1]);
  const stepsBot = STEPS.slice(ROWS[0] + ROWS[1]);

  // ラベルのはみ出し防止
  const SAFE_MARGIN = 24;
  const LABEL_W = Math.min(220, Math.max(160, width - SAFE_MARGIN));
  const clampX = (x: number) => Math.max(LABEL_W / 2, Math.min(x, width - LABEL_W / 2));

  return (
    <MotionDiv initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} viewport={{ once: true }}>
      <Box component="section" px="md" py={{ base: 16, md: 20 }} ref={containerRef}>
        <Title order={2} size="h1" mb={2}>History</Title>
        <Text c="dimmed" mb={8}>沿革</Text>

        <Box pos="relative" style={{ height, marginTop: 4 }}>
          <svg width="100%" height={height} style={{ display: 'block' }}>
            <path d={pathD} fill="none" stroke={LINE_COLOR} strokeWidth={6} strokeLinecap="round" />
            {nodePoints.map((p, i) => {
              const stage = i + 1;
              const isHL = HIGHLIGHT.has(stage);
              const fill = isHL ? DOT_FILL_HIGHLIGHT : '#fff';
              return (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r={DOT_R} fill={fill} stroke={DOT_STROKE} strokeWidth={4} />
                  <text
                    x={p.x}
                    y={p.y - (DOT_R + NUMBER_OFFSET)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    alignmentBaseline="middle"
                    fontSize={12}
                    fontWeight={700}
                    fill={DOT_STROKE}
                  >
                    {stage}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* ラベル */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {nodePoints.map((p, i) => {
              const rowIndex = i < stepsTop.length ? 0 : i < stepsTop.length + stepsMid.length ? 1 : 2;
              const step =
                rowIndex === 0 ? stepsTop[i]
                : rowIndex === 1 ? stepsMid[i - stepsTop.length]
                : stepsBot[i - stepsTop.length - stepsMid.length];

              const isHL = HIGHLIGHT.has(i + 1);

              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: clampX(p.x),
                    top: p.y + LABEL_OFFSET,
                    width: LABEL_W,
                    transform: 'translateX(-50%)',
                    color: TITLE_COLOR,
                    overflow: 'hidden',
                  }}
                >
                  <Text fw={900} size="lg" ta="center" style={{ marginBottom: 4, color: isHL ? DOT_STROKE : TITLE_COLOR }}>
                    {step.title}
                  </Text>
                  <Text
                    size="xs"
                    c="dimmed"
                    ta="center"
                    style={{ lineHeight: 1.4, wordBreak: 'break-word', overflowWrap: 'anywhere', maxWidth: '100%' }}
                  >
                    {step.desc}
                  </Text>
                </div>
              );
            })}
          </div>
        </Box>
      </Box>
    </MotionDiv>
  );
}
