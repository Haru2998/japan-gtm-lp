// ============================================================
// LP コンテンツ管理ファイル — すべての文言はここで管理します
// ここを編集するだけでLPの内容が変わります
// ============================================================

// ---------- META / SEO ----------
export const meta = {
  title: "Japan Go-To-Market Strategy | 日本市場進出支援・販路開拓コンサルティング",
  description:
    "日本市場への進出を検討する海外中小企業向けに、市場調査・販路開拓戦略・展示会支援・PR支援を一気通貫で提供。まずは無料初回相談から。",
  ogTitle: "Japan Go-To-Market Strategy — 日本市場進出の戦略パートナー",
  ogDescription:
    "日本進出の方法がわからない？市場調査・販路開拓・展示会支援・PRまで、海外企業の日本参入を戦略から実行まで伴走します。まずは無料相談を。",
  ogImage: "/og-image.png", // public/og-image.png に差し替えてください
  siteUrl: "https://your-domain.com", // 本番URLに差し替えてください
  twitterHandle: "@yourhandle",
};

// ---------- NAVIGATION ----------
export const nav = {
  brand: "Japan GTM",
  links: [
    { label: "サービス", href: "#services" },
    { label: "ご利用の流れ", href: "#flow" },
    { label: "よくある質問", href: "#faq" },
    { label: "お問い合わせ", href: "#cta" },
  ],
  primaryCta: "無料相談を予約する",
  primaryCtaHref: "#cta",
};

// ---------- HERO ----------
export const hero = {
  badge: "海外企業の日本市場進出をサポート",
  headline: "日本市場へ、\n自信を持って。",
  subheadline:
    "市場調査から販路開拓・展示会支援・PR施策まで。海外中小企業の日本進出を、戦略立案から実行まで一気通貫でサポートします。",
  trustLine: "市場調査  ·  販路開拓戦略  ·  展示会支援  ·  PR・ローカライズ",
  primaryCta: "無料相談を予約する",
  primaryCtaHref: "#cta",
  secondaryCta: "サービスを見る",
  secondaryCtaHref: "#services",
  subNote: "初回相談無料 · 契約不要",
  stats: [
    { value: "4", label: "主要サービス" },
    { value: "🗾", label: "日本拠点チーム" },
    { value: "EN", label: "英語対応可" },
  ],
};

// ---------- PROBLEM ----------
export const problem = {
  sectionLabel: "日本市場への壁",
  headline: "日本は世界有数の魅力的な市場。しかし、独自のルールが進出の壁になっています。",
  subheadline:
    "多くの海外企業が、日本進出において同じ課題に直面しています。次のような悩みはありませんか？",
  items: [
    {
      icon: "🔍",
      title: "「日本に自社製品の需要があるのか分からない」",
      description:
        "現地リサーチなしでは憶測に頼るしかありません。日本の消費者・BtoBバイヤーの好みは独特で、直感が外れることも少なくありません。",
    },
    {
      icon: "🤝",
      title: "「日本のビジネス慣習が全く違う」",
      description:
        "商談の進め方から契約交渉まで、日本には独自のルールがあります。文化的なミスが一度の商談を台無しにすることも。",
    },
    {
      icon: "🏪",
      title: "「代理店やバイヤーの探し方が分からない」",
      description:
        "日本の流通ネットワークは複雑で、関係重視の文化があります。適切な紹介なしのコールドアウトリーチではほとんど成果が出ません。",
    },
    {
      icon: "🎪",
      title: "「展示会に出たが成果につながらなかった」",
      description:
        "出展するだけでは不十分です。日本語の資料・商談後のフォロー戦略・文化的な対応がなければ、商談はコンバートしません。",
    },
    {
      icon: "🌐",
      title: "「日本向けにブランドをどう見せればいいか分からない」",
      description:
        "翻訳だけでは通用しません。自国で成功したメッセージが、日本市場では根本から見直しが必要なケースがほとんどです。",
    },
    {
      icon: "🚀",
      title: "「自社だけで日本進出を進めるのが難しい」",
      description:
        "現地パートナーなしでの日本進出は暗闇の中を歩くようなもの。内側から支えてくれる信頼できる存在が必要です。",
    },
  ],
  closingHeadline: "一人で抱え込まなくて大丈夫です。",
  closingText:
    "これらの課題は、私たちがこれまで何度も伴走してきた問題です。まずは話してみてください。",
  closingCta: "無料相談を予約する →",
};

// ---------- SERVICE OVERVIEW ----------
export const serviceOverview = {
  sectionLabel: "サービス内容",
  headline: "日本市場進出を、一気通貫でサポート",
  subheadline:
    "翻訳会社ではありません。「日本でどう売るか」を一緒に設計し、実行まで伴走する戦略パートナーです。",
  services: [
    {
      id: "market-research",
      icon: "📊",
      title: "市場調査",
      description:
        "日本に投資する前に、市場を正確に把握します。需要・競合・価格帯・消費者行動について、実行可能なインサイトをお届けします。",
      bullets: [
        "カテゴリ別の需要分析",
        "競合マッピング",
        "消費者・BtoBバイヤー行動調査",
        "流通チャネル・価格ベンチマーク",
      ],
      href: "#cta",
    },
    {
      id: "route-to-market",
      icon: "🗺️",
      title: "販路開拓戦略",
      description:
        "日本のバイヤーへの最適な販路を特定します。流通チャネルの整理からパートナー探し・ロードマップ作成まで対応します。",
      bullets: [
        "流通チャネルの選定・評価",
        "代理店・バイヤーの発掘",
        "パートナーシップ交渉支援",
        "日本市場参入ロードマップの策定",
      ],
      href: "#cta",
    },
    {
      id: "exhibition-support",
      icon: "🏛️",
      title: "展示会支援",
      description:
        "日本の展示会は大きなビジネスチャンス——準備次第で。企画から現場対応・商談後フォローまで、ROIを最大化します。",
      bullets: [
        "出展する展示会の選定・企画",
        "日本語マーケティング資料の制作",
        "当日の通訳・現場サポート",
        "名刺・リード管理とフォロー戦略",
      ],
      href: "#cta",
    },
    {
      id: "pr-localization",
      icon: "✍️",
      title: "PR・ローカライズ",
      description:
        "日本向けにブランドストーリーを再構築します。翻訳にとどまらず、日本のメディアとバイヤーに響くメッセージ設計を行います。",
      bullets: [
        "日本語コピーライティング・ブランド適応",
        "メディアリレーションズ・プレスカバレッジ",
        "Webサイト・カタログのローカライズ",
        "日本向けSNS戦略",
      ],
      href: "#cta",
    },
  ],
  serviceLinkLabel: "このサービスについて詳しく見る",
  bottomCta: "無料相談を予約する",
  bottomNote: "どのサービスが合うか分からない場合も、ご相談の中で一緒に考えます。",
};

// ---------- FEATURES ----------
export const features = {
  sectionLabel: "選ばれる理由",
  headline: "他とは違う、日本の戦略パートナー",
  subheadline:
    "多くのコンサルタントはレポートを渡して終わりです。私たちは最初の調査から初受注まで、ずっと伴走します。",
  items: [
    {
      icon: "🎯",
      title: "翻訳ではなく、戦略設計",
      description:
        "日本への参入方法——ポジショニング・チャネル・メッセージ・タイミング——を設計します。翻訳はその一部に過ぎません。",
    },
    {
      icon: "🗾",
      title: "深い日本市場知見",
      description:
        "日本のビジネス文化・流通ネットワーク・展示会・消費者行動について、幅広い業種での実践経験があります。",
    },
    {
      icon: "📍",
      title: "現地からのリアルな視点",
      description:
        "私たちは日本国内で活動しています。レポートには載らないリアルタイムの情報と、実際の人脈をご提供します。",
    },
    {
      icon: "🤝",
      title: "提案だけで終わらない実行支援",
      description:
        "資料を渡して終わりではありません。バイヤーとの初商談・展示会後のフォローまで、全工程に伴走します。",
    },
    {
      icon: "🌍",
      title: "英語対応（コミュニケーション）",
      description:
        "提案書・レポート・ミーティングはすべて英語で対応します。常に状況を正確に把握していただけます。",
    },
    {
      icon: "📦",
      title: "柔軟な関与モデル",
      description:
        "フル支援から展示会支援のみまで対応可能。フェーズ・予算・目標に合わせてスコープを調整します。",
    },
  ],
  primaryCta: "無料相談を予約する",
  secondaryCta: "ご利用の流れを見る",
};

// ---------- CASE STUDIES ----------
// ⚠️ ダミーデータです。実際の事例に差し替えてください
export const caseStudies = {
  sectionLabel: "支援実績",
  headline: "日本進出をサポートしてきた企業事例",
  subheadline:
    "日本市場参入の形はそれぞれ異なります。これまでのサポート事例をご紹介します。",
  disclaimer:
    "機密保護のため、詳細情報は一般化しています。具体的な数値・社名はプレースホルダーです。実際の事例データに差し替えてください。",
  disclaimerLabel: "⚠️ 編集者メモ:",
  items: [
    {
      tag: "食品・飲料",
      tagColor: "bg-orange-100 text-orange-700",
      region: "欧州ブランド",
      headline: "【事例Placeholder】6か月で初の日本代理店との契約締結",
      summary:
        "欧州の食品ブランドが日本進出を検討。市場調査から流通チャネルの選定、初出展の展示会支援まで伴走し、国内代理店との契約締結につなげました。",
      results: [
        { label: "初の代理店商談まで", value: "【X】か月" },
        { label: "展示会獲得リード数", value: "【X】件" },
        { label: "参入完了までの期間", value: "【X】か月" },
      ],
      isPlaceholder: true,
    },
    {
      tag: "ライフスタイル・デザイン",
      tagColor: "bg-purple-100 text-purple-700",
      region: "北米ブランド",
      headline: "【事例Placeholder】ブランドの日本語化が小売の扉を開いた",
      summary:
        "日本での単独進出に苦戦していた北米ライフスタイルブランドのストーリーを再構築。プレミアムポジションに再配置し、国内大手小売との商談につなげました。",
      results: [
        { label: "アプローチした小売パートナー数", value: "【X】社" },
        { label: "商談化率", value: "【X】%" },
        { label: "メディア掲載数", value: "【X】媒体" },
      ],
      isPlaceholder: true,
    },
    {
      tag: "BtoBメーカー",
      tagColor: "bg-blue-100 text-blue-700",
      region: "アジア系メーカー",
      headline: "【事例Placeholder】展示会戦略の刷新で質の高いリードを獲得",
      summary:
        "大手展示会で成果ゼロだったメーカーが翌年の出展戦略を全面刷新。資料・メッセージ・フォロー体制を再設計し、質の高いリード獲得を実現しました。",
      results: [
        { label: "展示会での有効リード数", value: "【X】件" },
        { label: "商談設定数", value: "【X】件" },
        { label: "パートナー交渉件数", value: "【X】件" },
      ],
      isPlaceholder: true,
    },
  ],
  cta: "こんな成果を出したいと思いませんか？まずは話してみましょう。",
  ctaHref: "#cta",
  ctaButton: "無料相談を予約する →",
};

// ---------- FLOW ----------
export const flow = {
  sectionLabel: "ご利用の流れ",
  headline: "初回相談から日本市場での成果まで",
  subheadline:
    "不確実性を減らし、自信を持って動けるようにするための、明確な4ステップのプロセスです。",
  steps: [
    {
      number: "01",
      title: "初回相談",
      subtitle: "無料 · 30〜45分",
      description:
        "貴社のビジネス・製品・日本進出への目標をお聞かせください。質問を重ね、率直な初期フィードバックをお伝えします。営業トークは一切ありません。",
      note: "契約不要",
    },
    {
      number: "02",
      title: "市場調査・分析",
      subtitle: "リサーチと分析",
      description:
        "ターゲット市場・競合環境・最適な参入ルートをリサーチします。機会と障壁を明確に整理してお届けします。",
      note: "合意したスケジュールで納品",
    },
    {
      number: "03",
      title: "戦略提案",
      subtitle: "日本GTMプランの策定",
      description:
        "チャネル・パートナー・ポジショニング・タイムラインを含む、貴社専用の市場参入戦略をご提案します。次のアクションが明確になります。",
      note: "完全カスタマイズ",
    },
    {
      number: "04",
      title: "実行支援",
      subtitle: "伴走サポート",
      description:
        "提案で終わりではありません。展示会準備・バイヤーとの商談・ローカライズ・継続的な戦略レビューまで、伴走し続けます。",
      note: "必要に応じた柔軟な関与",
    },
  ],
  bottomCta: "ステップ1から始める（無料）",
};

// ---------- FAQ ----------
export const faq = {
  sectionLabel: "よくある質問",
  headline: "日本市場進出に関するよくある疑問",
  subheadline:
    "新しい市場への参入には多くの疑問がつきものです。よくいただく質問をまとめました。",
  items: [
    {
      question: "どの段階から相談できますか？",
      answer:
        "できるだけ早い段階でのご相談をおすすめします。日本参入をまだ検討中の段階でも、機会の見極めからお手伝いできます。大きなリソースを投下する前に、可能性を正確に把握することが最も価値のある第一歩です。",
    },
    {
      question: "英語で対応してもらえますか？",
      answer:
        "はい。提案書・レポート・ミーティングはすべて英語で対応します。言語の壁を心配する必要はありません。代理店・メディア・バイヤーとの日本語コミュニケーションは私たちが担当します。",
    },
    {
      question: "展示会支援だけでも依頼できますか？",
      answer:
        "はい。市場調査・販路開拓戦略・PR・ローカライズなど、個別サービスのみのご依頼も可能です。展示会支援単体のご依頼も承っています。まずはご要件をお聞かせください。",
    },
    {
      question: "費用感を教えてください。",
      answer:
        "支援スコープと期間によって異なります。プロジェクト型・月額顧問型・成果報酬型など、状況に応じた柔軟な契約モデルに対応しています。初回相談は無料です。ご相談後、透明性のある見積もりをご提示します。",
    },
    {
      question: "日本法人がなくても相談できますか？",
      answer:
        "はい、問題ありません。クライアントの多くは日本拠点を持たない海外企業です。それがご相談いただく理由でもあります。法人設立が必要かどうかの判断も含めてサポートします。",
    },
    {
      question: "どんな業種の経験がありますか？",
      answer:
        "食品・飲料、ライフスタイル・デザイン商材、ヘルス＆ウェルネス、消費財、工芸品、BtoBメーカーなど幅広い業種での支援実績があります。対応可能かご不明な場合はお気軽にお聞きください。経験の範囲については率直にお伝えします。",
    },
  ],
  bottomHeadline: "その他のご質問はありますか？",
  bottomText: "最も早く答えを得る方法は、直接お話しすることです。",
  bottomCta: "無料相談を予約する →",
};

// ---------- CTA (Bottom) ----------
export const ctaSection = {
  headline: "日本市場への第一歩を、一緒に踏み出しませんか？",
  subheadline:
    "正しい戦略と正しいパートナーがあれば、日本市場は大きなチャンスになります。まずは無料・ノーコミットメントの相談から始めましょう。",
  primaryCta: "無料相談を予約する",
  primaryCtaHref: "#contact",
  secondaryCta: "サービスを見る",
  secondaryCtaHref: "#services",
  trustPoints: ["初回相談無料", "英語対応可", "日本法人不要"],
  formTitle: "お問い合わせフォーム",
  formNote: "フォームを設置する場所です。Googleフォーム・Typeform・Formspree などを埋め込んでください。",
  formFields: ["お名前", "会社名", "メールアドレス", "お問い合わせ内容"],
  formSubmit: "送信する（placeholder）",
};

// ---------- FOOTER ----------
export const footer = {
  brand: "Japan Go-To-Market Strategy",
  tagline: "日本市場進出の戦略パートナー",
  description:
    "海外中小企業の日本市場参入を、市場調査・販路開拓・展示会支援・PRまで一気通貫でサポートします。",
  navigationLabel: "ナビゲーション",
  links: [
    { label: "サービス", href: "#services" },
    { label: "ご利用の流れ", href: "#flow" },
    { label: "よくある質問", href: "#faq" },
    { label: "お問い合わせ", href: "#cta" },
  ],
  contactLabel: "まずは相談してみませんか？",
  contactNote: "初回相談は無料で、契約の義務はありません。",
  contactCta: "無料相談を予約する",
  contactCtaHref: "#cta",
  copyright: `© ${new Date().getFullYear()} Japan Go-To-Market Strategy. All rights reserved.`,
  legalNote: "本サイトの情報は参考目的です。サービス内容は業種・地域によって異なる場合があります。",
};
