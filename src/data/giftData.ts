export type MediaType = 'image' | 'video';

export interface GalleryMediaItem {
  id: number;
  type: MediaType;
  src: string;
}

export interface HeroPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface StoryLog {
  id: string;
  label: string;
  title: string;
  primaryText: string;
  secondaryText: string;
  dotColor: 'primary' | 'secondary';
}

export const HERO_PHOTO: HeroPhoto = {
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrCVFSFCrr3-S-L20euU4xmCbdGnxyu-tlwADtpZW3DXDc0HC1TWzk4wf9JM3x-oYTLTFB4D0ZepLijYJBbwZCosK3w1Cpw614xvQJgjpSlHrHJMwvFpy8FjqmrBscF8t6RS_T_LGNAJCSSh50YI0ZE1ZuQUAkEpVhJ8CmVbt33ic9FdzxF54glkSqk1dSSQgKwD93bNQ6PMhKYZ7j-hqAzCRCihEhRYunC1JAp0D0_B7ribpfWj0CsJ3vJ0DYY',
  alt: 'Jay and his best friend smiling side by side',
  title: 'Brothers By Choice',
  caption:
    'Two years of friendship that started in a comment section and turned into real brotherhood.',
};

// Raw 42-item gallery dump (34 photos + 8 videos), ordered naturally without tags or labels
const RAW_MEDIA_LIST: { type: MediaType; src: string }[] = [
  { type: 'image', src: '/assets/aistudio/639520221_2769309823418074_5624671544674656918_n_87064446.jpg' },
  { type: 'image', src: '/assets/aistudio/640172519_953430267256693_6876874574486641631_n_835f38f2.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260313_105111_731_32e29c26.mp4' },
  { type: 'image', src: '/assets/aistudio/641376781_936056615577514_3715269546994279667_n_d963f6c6.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260328_110134_886_c44ea2e5.jpg' },
  { type: 'image', src: '/assets/aistudio/642713770_1560385301932864_1445215874899877863_n_25313172.jpg' },
  { type: 'image', src: '/assets/aistudio/643451434_1104583548478824_544966191539365864_n_457a104e.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260313_105422_339_f59e4efc.mp4' },
  { type: 'image', src: '/assets/aistudio/644481328_1258486209132857_808196691808564953_n_fc8f33cb.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260328_110817_691_84e47d78.jpg' },
  { type: 'image', src: '/assets/aistudio/677875842_1588701785561021_30356691080133182_n_af4a945e.jpg' },
  { type: 'image', src: '/assets/aistudio/698815578_960887686346658_5884599851382006305_n__4f53b730.jfif' },
  { type: 'video', src: '/assets/aistudio/VID_20260323_074539_569_952bb673.mp4' },
  { type: 'image', src: '/assets/aistudio/739117948_1464539695357378_7791042679963625578_n_82f6ac1d.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260328_110819_481_6f8a0227.jpg' },
  { type: 'image', src: '/assets/aistudio/750473054_1658898765177996_7706945356851392296_n__c3242bd0.jfif' },
  { type: 'image', src: '/assets/aistudio/863947255_1157872250099018_8049908182343807507_n_afa1af55.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260323_074541_012_14e76925.mp4' },
  { type: 'image', src: '/assets/aistudio/908254675_1129282033150109_2607194699428479840_n__18a56c16.jfif' },
  { type: 'image', src: '/assets/aistudio/IMG_20260328_230333_467_7aae8269.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260403_142801_460_88397aee.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260323_074546_749_d9a57b5d.mp4' },
  { type: 'image', src: '/assets/aistudio/IMG_20260405_223214_610_ee55495f.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260405_223615_539_461b02af.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260412_023430_058_f92f7310.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260416_174409_304_5d2777e3.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260323_103828_527_730c71d9.mp4' },
  { type: 'image', src: '/assets/aistudio/IMG_20260416_174911_929_6aab647c.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG_20260416_175016_405_1ac88ed6.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0022_f31d0d4b.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0023_6fe37949.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260403_022400_451_4f624e6b.mp4' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0025_6e67e1ee.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0027_760d67a1.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0031_896fc7cb.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0032_1a657111.jpg' },
  { type: 'video', src: '/assets/aistudio/VID_20260416_103548_391_bbc7ed76.mp4' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0035_113a4c94.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0036_efba7a2a.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0037_ddc04d69.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0038_3b426266.jpg' },
  { type: 'image', src: '/assets/aistudio/IMG-20260801-WA0039_f7386ce7.jpg' },
];

export const GALLERY_MEDIA: GalleryMediaItem[] = RAW_MEDIA_LIST.map((item, id) => ({
  id,
  ...item,
}));

export const STORY_LOGS: StoryLog[] = [
  {
    id: 'log-1',
    label: 'Log 01 // Origin Story',
    title: 'How a comment section started it all',
    primaryText:
      "Most people meet in school or down the street. We met two years ago in a random comment section—and somehow one reply turned into two years of non-stop conversations, inside jokes, and having each other's backs across the distance.",
    secondaryText:
      'Different places, same wavelength. You went from a stranger on my screen to the elder brother I actually listen to.',
    dotColor: 'primary',
  },
  {
    id: 'log-2',
    label: 'Log 02 // Co-Pilot',
    title: 'Late-night calls & unfiltered chaos',
    primaryText:
      "Honestly, my favourite memories aren't about being in the same room, they're those chats that continued till 1AM in the morning, debates over nothing and random ass memes.",
    secondaryText:
      'Even from miles away, you always show up when it counts. That means more than I ever say out loud.',
    dotColor: 'secondary',
  },
  {
    id: 'log-3',
    label: 'Log 03 // Age 23',
    title: "Proud of the man you're becoming",
    primaryText:
      "Watching you navigate 23—handling pressure quietly, chasing your goals, and still checking in from miles away to make sure I'm doing okay—is genuinely inspiring.",
    secondaryText:
      "You don't need a suit of armor to be the strongest person in the squad. You already are.",
    dotColor: 'primary',
  },
  {
    id: 'log-4',
    label: 'Log 04 // 2027 Pact',
    title: 'What I wish for you in 2027',
    primaryText:
      "In 2027, I hope you get every win you've been quietly working for, zero unnecessary stress, and maybe—just maybe—we finally pull off that in-person hangout.",
    secondaryText:
      "Whatever missions 2027 throws at us, we're tackling them side by side—different cities, same squad, bigger year.",
    dotColor: 'secondary',
  },
];
