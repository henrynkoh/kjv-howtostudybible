/**
 * Categories for "성경 해석의 원칙" (Principles of Biblical Interpretation) sermon.
 * Verses are grouped by theme; source: KJV only.
 */
export const verseCategories = [
  {
    id: "fellowship",
    title: "성경 공부는 교제 속에서 (Bible Study in Fellowship)",
    titleEn: "Bible Study in Fellowship",
    description:
      "Those outside cannot understand; the mystery is given to those in the church (Mark 4).",
  },
  {
    id: "godliness-mystery",
    title: "경건의 비밀 (Mystery of Godliness)",
    titleEn: "Mystery of Godliness",
    description: "The church follows the way of Christ (1 Timothy 3).",
  },
  {
    id: "milk-principles",
    title: "젖과 기초 원리 (Milk and First Principles)",
    titleEn: "Milk and First Principles",
    description: "Principles for discerning good and evil; milk vs. solid food (Hebrews 5).",
  },
  {
    id: "scripture-hope",
    title: "성경과 소망 (Scripture and Hope)",
    titleEn: "Scripture and Hope",
    description: "What was written was for our learning and hope (Romans 15, 2 Timothy 3).",
  },
  {
    id: "all-about-christ",
    title: "성경은 예수님에 관한 것 (All Scripture Concerning Christ)",
    titleEn: "All Scripture Concerning Christ",
    description: "Moses and all the prophets: things concerning himself (Luke 24).",
  },
  {
    id: "genesis-six",
    title: "창세기 6장 — 하나님의 아들들 (Genesis 6 — Sons of God)",
    titleEn: "Genesis 6 — Sons of God",
    description: "Sons of God, daughters of men, and giants (Genesis 6).",
  },
  {
    id: "one-blood-one-flesh",
    title: "한 피, 한 육체 (One Blood, One Flesh)",
    titleEn: "One Blood, One Flesh",
    description: "One blood for all nations; one flesh in marriage and in Christ (Acts 17, Genesis 2, Ephesians 5).",
  },
  {
    id: "body-flesh-spirit",
    title: "육체와 형체, 영 (Body, Flesh, and Spirit)",
    titleEn: "Body, Flesh, and Spirit",
    description: "Flesh and bones vs. spirit; life in the blood; spiritual body (Luke 24, Matthew 22, 1 Corinthians 15, Leviticus 17, 1 Thessalonians 5).",
  },
  {
    id: "christs-flesh-blood",
    title: "그리스도의 육체와 피 (Christ’s Flesh and Blood)",
    titleEn: "Christ’s Flesh and Blood",
    description: "Christ partook of flesh and blood like the brethren; tempted; same body (Romans 8, Hebrews 2, 4, Philippians 2).",
  },
  {
    id: "body-sin-broken",
    title: "죄의 몸 멸함, 몸 떼심 (Body of Sin Destroyed, Body Broken)",
    titleEn: "Body of Sin Destroyed, Body Broken",
    description: "Body of sin destroyed; body broken for us (Romans 6, 1 Corinthians 11).",
  },
  {
    id: "sons-of-god-creation",
    title: "창조 시 하나님의 아들들 (Sons of God at Creation)",
    titleEn: "Sons of God at Creation",
    description: "Sons of God at earth’s foundation; angels not called sons (Job 38, Hebrews 1).",
  },
  {
    id: "heirs-call-things-not",
    title: "상속자와 없는 것을 있는 것 같이 부르심 (Heirs and God Calls Things That Are Not)",
    titleEn: "Heirs and God Calls Things That Are Not",
    description: "Joint-heirs with Christ; God calls things that are not as though they were; seated with Christ (Romans 8, 4, Ephesians 2).",
  },
  {
    id: "kingdom-inheritance",
    title: "왕국 상속 못 받는 자 (Those Who Do Not Inherit the Kingdom)",
    titleEn: "Those Who Do Not Inherit the Kingdom",
    description: "Lists of works of the flesh; correct interpretation: not about believers losing salvation (1 Corinthians 6, Galatians 5, Ephesians 5).",
  },
  {
    id: "blood-for-blood",
    title: "피 흘리면 피 (Blood for Blood)",
    titleEn: "Blood for Blood",
    description: "Whoever sheds man’s blood, by man shall his blood be shed (Genesis 9).",
  },
  {
    id: "angels-judgment",
    title: "천사와 심판 (Angels and Judgment)",
    titleEn: "Angels and Judgment",
    description: "Angels that sinned; reserved unto judgment (2 Peter 2, Jude).",
  },
] as const;

export type CategoryId = (typeof verseCategories)[number]["id"];
