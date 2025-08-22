'use client';

import { Container } from '@mantine/core';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import MainVisualSection from '../components/service/MainVisualSection';
import DetailsSection from "../components/service/DetailsSection";
import MessageSection from '../components/service/MessageSection';
import ContactBanner from '../components/ui/ContactBanner';

const images = [
  "/images/service/carousel1.jpg",
  "/images/service/carousel2.jpg",
  "/images/service/carousel3.jpg",
];

export default function ServicePage() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="lg" py="xl">
        <PageTitle title="Service" subtitle="サービス" />
        <MainVisualSection />
        <DetailsSection
          number="01"
          title="ムリサポ™（自力就活ムリゲーサポート）"
          description="就活の悩みをまるごと解決。自己分析/ES/面接/内定まで伴走。"
          images={images}
        />
        <DetailsSection
          number="02"
          title="WANT キャリア設計サポート"
          description="“やりたい”を軸に働き方を設計する、自己定義型の支援プログラム。"
          images={images}
        />
        <DetailsSection
          number="03"
          title="起業支援プログラム（社長育成）"
          description="グループ企業化を前提とした、Dot.A式“起業のリアル”支援。CF相談〜立ち上げ伴走まで。"
          images={images}
        />
        <DetailsSection
          number="04"
          title="副業・フリーランス支援制度"
          description="「とりあえず稼ぐ」から「価値で選ばれる」までの副業成長導線。LINE営業/インスタ運用など。"
          images={images}
        />
        <DetailsSection
          number="05"
          title="営業×育成型キャリア支援"
          description="Wi-Fi／太陽光など“売れる商材”を使って、成果と成長を両立させる営業育成プラン。"
          images={images}
        />
        <DetailsSection
          number="06"
          title="インスタ DM 部隊（SNS 運用＆教育）"
          description="毎日 DM を送るシンプル業務の中で、継続力・マーケセンス・仕組み思考を習得。"
          images={images}
        />
        <MessageSection />
      </Container>
      <ContactBanner />
    </>
  );
}
