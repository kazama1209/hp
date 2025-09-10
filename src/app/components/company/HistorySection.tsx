'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Title, Text, Timeline } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks'; 
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

type Step = { title: string; description: string };

const STEPS: Step[] = [
  { title: '2018.06', description: 'Dot.A創業。個人の挑戦から始まった「0→1」フェーズ' },
  { title: '2019.09', description: 'Wi-Fi訪問販売部隊を立ち上げ、学生インターンの受け入れ開始' },
  { title: '2019.11', description: 'Wi-Fi訪問販売部隊で全国1位を達成。学生の挑戦が業界に旋風を巻き起こす' },
  { title: '2020.04', description: 'コロナ禍を逆手に取ったオンライン体制整備。地方からの参画も加速' },
  { title: '2020.10', description: 'ホワイトニング事業にて全国1位を達成。美容×営業での新領域を切り拓く' },
  { title: '2021.06', description: 'DMMとの事業提携を開始。育成と拡張の新たなステージへ' },
  { title: '2021.11', description: '自社開発のD2C事業（オーダーメイドシャンプー）を売却' },
  { title: '2022.02', description: '起業輩出第1号「Road.A」創業。教育領域での支援軸を形成' },
  { title: '2022.05', description: '起業輩出第2号「Runfree」創業。自由な挑戦の受け皿として始動' },
  { title: '2023.01', description: 'マーケティング／人事領域の支援強化。キャリア支援事業の基盤整備' },
  { title: '2024.04', description: '学生向け支援事業「ムリサポ」展開。Z世代向けフルサポート体制構築' },
  { title: '2024.10', description: '起業輩出第3号「C.B」創業。“Play Earth”を掲げ海外展開も視野に' },
  { title: '2025.07', description: '起業輩出第4号「R.D」創業。Dot.A経済圏としての展開が加速' },
  { title: '現在',    description: '在籍80名（業務委託含む）を突破。年内100名体制へ向けて拡張中' },
];

const HIGHLIGHT = new Set<number>([3, 7, 14]);

const ROWS = [4, 4, 3, 3] as const;
const DOT_R = 14;
const NUMBER_OFFSET = 14;

const LINE_COLOR = '#E9EEF5';
const DOT_STROKE = '#15346B';
const DOT_FILL_HIGHLIGHT = '#15346B';
const TITLE_COLOR = '#0B162B';

export default function HistorySection() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  const CORE_HEIGHT = 560;
  const LABEL_OFFSET = 20;
  const LABEL_H = 80;
  const height = CORE_HEIGHT + LABEL_OFFSET + LABEL_H;

  const TOP_PAD = 36;
  const paddingX = 56;
  const cornerR = 64;

  useEffect(() => {
    const ro = new ResizeObserver((entries) => setWidth(entries[0].contentRect.width));
    const el = containerRef.current;
    if (el) ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ROW_GAP = (CORE_HEIGHT - TOP_PAD * 2) / 3;
  const y1 = TOP_PAD;
  const y2 = TOP_PAD + ROW_GAP;
  const y3 = TOP_PAD + ROW_GAP * 2;
  const y4 = TOP_PAD + ROW_GAP * 3;

  const tailLen = Math.max(40, Math.min(120, (width - paddingX * 2) * 0.08));

  const [row1Xs, row2Xs, row3Xs, row4Xs] = useMemo(() => {
    const xsRow = (count: number, ltr: boolean, leftInset = 0, rightInset = 0) => {
      const L = paddingX + leftInset;
      const R = width - paddingX - rightInset;
      const span = count > 1 ? (R - L) / (count - 1) : 0;
      const arr = Array.from({ length: count }, (_, i) => L + i * span);
      return ltr ? arr : arr.reverse();
    };
    return [
      xsRow(ROWS[0], true,  tailLen, 0),
      xsRow(ROWS[1], false, 0,        0),
      xsRow(ROWS[2], true,  0,        0),
      xsRow(ROWS[3], false, 0,   tailLen)
    ];
  }, [width, paddingX, tailLen]);

  const pathD = useMemo(() => {
    const xL = paddingX, xR = width - paddingX;
    const d1 = `M ${xL} ${y1} L ${xR} ${y1}`;
    const turn1 = `M ${xR} ${y1} C ${xR + cornerR} ${y1 + 10}, ${xR + cornerR} ${y2 - 10}, ${xR} ${y2}`;
    const d2 = `M ${xR} ${y2} L ${xL} ${y2}`;
    const turn2 = `M ${xL} ${y2} C ${xL - cornerR} ${y2 + 10}, ${xL - cornerR} ${y3 - 10}, ${xL} ${y3}`;
    const d3 = `M ${xL} ${y3} L ${xR} ${y3}`;
    const turn3 = `M ${xR} ${y3} C ${xR + cornerR} ${y3 + 10}, ${xR + cornerR} ${y4 - 10}, ${xR} ${y4}`;
    const d4 = `M ${xR} ${y4} L ${xL} ${y4}`;
    return [d1, turn1, d2, turn2, d3, turn3, d4].join(' ');
  }, [width, y1, y2, y3, y4, paddingX, cornerR]);

  const nodePoints = useMemo(() => {
    const a = row1Xs.map((x) => ({ x, y: y1 }));
    const b = row2Xs.map((x) => ({ x, y: y2 }));
    const c = row3Xs.map((x) => ({ x, y: y3 }));
    const d = row4Xs.map((x) => ({ x, y: y4 }));
    return [...a, ...b, ...c, ...d];
  }, [row1Xs, row2Xs, row3Xs, row4Xs, y1, y2, y3, y4]);

  const stepsRow1 = STEPS.slice(0, ROWS[0]);
  const stepsRow2 = STEPS.slice(ROWS[0], ROWS[0] + ROWS[1]);
  const stepsRow3 = STEPS.slice(ROWS[0] + ROWS[1], ROWS[0] + ROWS[1] + ROWS[2]);
  const stepsRow4 = STEPS.slice(ROWS[0] + ROWS[1] + ROWS[2]);

  const SAFE_MARGIN = 24;
  const LABEL_W = Math.min(220, Math.max(160, width - SAFE_MARGIN));
  const clampX = (x: number) => Math.max(LABEL_W / 2, Math.min(x, width - LABEL_W / 2));

  const JITTER: number[] = [0, 4, -2, 6];

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Box component="section" px="md" py={{ base: 16, md: 20 }} ref={containerRef}>
        <Title order={2} size="h1" mb={2}>History</Title>
        <Text c="dimmed" mb={8}>沿革</Text>

        {isMobile ? (
          <Timeline active={STEPS.length} lineWidth={2}>
            {STEPS.map((step, i) => {
              const isHighLight = HIGHLIGHT.has(i + 1);
              return (
                <Timeline.Item
                  key={i}
                  bullet={
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        backgroundColor: isHighLight ? "#15346B" : "#fff"
                      }}
                    />
                  }
                >
                  <Text fw={900} size="sm" c={isHighLight ? "#15346B" : undefined}>
                    {step.title}
                  </Text>
                  <Text size="sm" c="dimmed">
                    {step.description}
                  </Text>
                </Timeline.Item>
              );
            })}
          </Timeline>
        ) : (
            <Box pos="relative" style={{ height, marginTop: 4 }}>
              <svg width="100%" height={height} style={{ display: 'block' }}>
                <path d={pathD} fill="none" stroke={LINE_COLOR} strokeWidth={6} strokeLinecap="round" />

                {nodePoints.map((p, i) => {
                  const stage = i + 1;
                  const isHighLight = HIGHLIGHT.has(stage);
                  const fill = isHighLight ? DOT_FILL_HIGHLIGHT : '#fff';
                  const numberY = Math.max(p.y - (DOT_R + NUMBER_OFFSET));

                  return (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r={DOT_R} fill={fill} stroke={DOT_STROKE} strokeWidth={4} />
                      <text
                        x={p.x}
                        y={numberY}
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

              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                {nodePoints.map((p, i) => {
                  const r1 = stepsRow1.length;
                  const r2 = stepsRow2.length;
                  const r3 = stepsRow3.length;
                  let step: Step;
                  let rowIdx = 0;

                  if (i < r1) {
                    step = stepsRow1[i];
                    rowIdx = 0;
                  } else if (i < r1 + r2) {
                    step = stepsRow2[i - r1];
                    rowIdx = 1;
                  } else if (i < r1 + r2 + r3) {
                    step = stepsRow3[i - r1 - r2];
                    rowIdx = 2;
                  } else {
                    step = stepsRow4[i - r1 - r2 - r3];
                    rowIdx = 3;
                  }

                  const isHighLight = HIGHLIGHT.has(i + 1);
                  const jitterY = JITTER[rowIdx % JITTER.length];

                  return (
                    <div
                      key={i}
                      style={{
                        position: 'absolute',
                        left: clampX(p.x),
                        top: p.y + LABEL_OFFSET + jitterY,
                        width: LABEL_W,
                        transform: 'translateX(-50%)',
                        color: TITLE_COLOR,
                        overflow: 'hidden',
                        pointerEvents: 'none',
                      }}
                    >
                      <Text
                        fw={900}
                        size="lg"
                        ta="center"
                        style={{ marginBottom: 4, color: isHighLight ? DOT_STROKE : TITLE_COLOR }}
                      >
                        {step.title}
                      </Text>
                      <Text
                        size="xs"
                        c="dimmed"
                        ta="center"
                        style={{
                          lineHeight: 1.6,
                          whiteSpace: 'normal',
                          wordBreak: 'break-word',
                          overflowWrap: 'anywhere',
                          maxWidth: 200,
                        }}
                      >
                        {step.description}
                      </Text>
                    </div>
                  );
                })}
              </div>
            </Box>
          )}
        </Box>
    </MotionDiv>
  );
}
