import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import dedent from 'dedent';

const GMAIL_USER = process.env.GMAIL_USER!;
const GMAIL_PASS = process.env.GMAIL_PASS!;

export async function POST(req: Request) {
  const body = await req.json();

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_PASS,
    },
  });

  try {
    // 管理者宛メール
    await transporter.sendMail({
      from: GMAIL_USER,
      to: GMAIL_USER,
      cc: ['koki.shibasaki@dota.business', 'ayumi24129@gmail.com'],
      subject: 'HP よりお問い合わせがありました',
      text: dedent(`
        お名前: ${body.name}
        フリガナ: ${body.nameKana}
        法人名: ${body.company}
        電話番号: ${body.phone}
        メールアドレス: ${body.email}

        
        【お問い合わせ内容】
        ${body.message}
      `),
    });

    // ユーザー宛メール
    await transporter.sendMail({
      from: GMAIL_USER,
      to: body.email,
      subject: '【株式会社 Dot.A】お問い合わせ受付のご連絡',
      text: dedent(`
        ${body.name} 様

        このたびはお問い合わせいただき、誠にありがとうございます。
        以下の内容で受け付けました。担当者より折り返しご連絡いたしますので、しばらくお待ちください。

        【お問い合わせ内容】
        ${body.message}


        ※このメールは自動返信です。返信は不要です。

        株式会社 Dot.A
        〒160-0023 東京都新宿区西新宿3-9-7-318 フロンティア新宿タワーオフィス
        電話番号: 03-5770-2250
      `),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
