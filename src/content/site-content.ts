export type Service = {
  title: string;
  description: string;
};

export type Work = {
  category: string;
  title: string;
  description: string;
};

export const siteContent = {
  company: {
    name: "ASTER WORKS",
    shortName: "ASTER",
    tagline: "仕事の景色を、少しずつ良くする。",
    description:
      "ASTER WORKSは、現場の声を丁寧に聞きながら、伝わる仕組みと体験を一緒につくるチームです。",
    contactEmail: "hello@example.com",
    address: "東京都渋谷区（ここを自社の所在地に変更）",
  },
  hero: {
    eyebrow: "DESIGNING BETTER WORK",
    title: "人と仕事のあいだに、\n気持ちよく進む仕組みを。",
    description:
      "考えること、伝えること、続けること。日々の仕事が少し軽くなるための、デザインと伴走を届けます。",
    ctaLabel: "相談してみる",
  },
  services: [
    {
      title: "業務の見える化",
      description:
        "いま起きていることを一緒にほどき、迷わず動ける流れへ整えます。",
    },
    {
      title: "伝わる資料と体験",
      description:
        "サービスの魅力が自然に届く、言葉・画面・導線を考えます。",
    },
    {
      title: "小さく始める改善",
      description:
        "大きく変える前に、現場で試せる小さな一歩から伴走します。",
    },
  ] satisfies Service[],
  works: [
    {
      category: "WORKFLOW",
      title: "毎日の相談を、迷わない流れへ",
      description: "相談の受け方と進め方を整理する、社内向けの仕組みづくり。",
    },
    {
      category: "COMMUNICATION",
      title: "選ばれる理由を、ひと目で伝える",
      description: "サービス紹介の言葉と見せ方を、チームで育てるプロジェクト。",
    },
    {
      category: "LEARNING",
      title: "新しい道具を、今日の仕事にする",
      description: "実際の業務を題材にした、少人数の実践ワークショップ。",
    },
  ] satisfies Work[],
  about: {
    label: "ABOUT",
    title: "変えるのは、\n見た目だけではありません。",
    description:
      "私たちが大切にするのは、つくった後に現場で使われ続けることです。関わる人の言葉と手触りを残しながら、次の行動が自然に決まる状態を目指します。",
  },
  contact: {
    label: "CONTACT",
    title: "まずは、いま考えていることから。",
    description:
      "相談内容がまだまとまっていなくても大丈夫です。いま困っていることや、試してみたいことを教えてください。",
  },
};
