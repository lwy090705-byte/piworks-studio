import type { LegalDict } from "./types";

const tl: LegalDict = {
  code: "tl",
  label: "Filipino",
  navPrivacy: "Patakaran sa Privacy",
  navTerms: "Mga Tuntunin ng Serbisyo",
  back: "Bumalik sa home",
  opTitle: "Impormasyon ng negosyo",
  opCompany: "Kumpanya",
  opBiz: "Rehistro ng negosyo blg.",
  opContact: "Kontak",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  opContactValue: "Form ng tanong 24/7 o lwy090705@gmail.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Patakaran sa Privacy",
    lead: "Ang {brand} ay nangongolekta lamang ng impormasyong kailangan para sa isang kahilingan sa paggawa, at agad itong binubura kapag natapos ang konsultasyon.",
    updated: "Epektibo Disyembre 13, 2026",
    sections: [
      {
        h: "1. Tungkol sa patakarang ito",
        p: [
          "Ipinaliwanag ng patakarang ito kung paano pinoproseso ng {brand} (piworks-studio.vercel.app, ang \"Serbisyo\"), na pinapatakbo ng The More Co., Ltd. (ang \"Kumpanya\"), ang impormasyong ipinapadala mo sa pamamagitan ng 24-oras na online na form ng tanong.",
          "Sinusunod namin ang naaangkop na batas sa privacy at ang kailangan lang ng konsultasyon ang kinokolekta namin. Kung magbabago ang patakarang ito, ilalathala namin ang pagbabago at ang petsa ng bisa sa pahinang ito.",
        ],
      },
      {
        h: "2. Ano ang kinokolekta namin",
        p: ["Kapag nagpadala ka ng tanong, natatanggap namin:"],
        ul: [
          "Kailangan — ang pangalan mo o pangalan ng negosyo",
          "Kailangan — email o numero ng telepono",
          "Kailangan — paglalarawan ng app na gusto mo",
          "Kailangan — ang package na interesado ka",
          "Opsyonal — kung gusto mo ng tawag sa telepono (kung ito lang ang minarkahan mo)",
          "Awtomatiko — ang wika at mode ng pagtingin mo",
        ],
        ulPi: [
          "Kailangan — ang pangalan mo o pangalan ng negosyo",
          "Kailangan — email o numero ng telepono",
          "Kailangan — paglalarawan ng app na gusto mo",
          "Kailangan — ang package na interesado ka",
          "Opsyonal — kung gusto mo ng tawag sa telepono (kung ito lang ang minarkahan mo)",
          "Awtomatiko — ang wika at mode ng pagtingin mo (Pi o web)",
        ],
        p2: [
          "Ang IP address at detalye ng browser mo ay maaaring pansamantalang lumitaw sa access log ng hosting provider. Ginagamit namin ito para patakbuhin ang Serbisyo at pigilan ang pang-aabuso.",
        ],
      },
      {
        h: "3. Bakit namin ito ginagamit",
        p: [
          "Ginagamit namin ang impormasyon mo para sumagot ng tantya at konsultasyon, para ipaalam sa iyo ang iskedyul, at para magkaroon ng talaan ng tanong.",
          "Hindi namin ito ginagamit sa advertising o marketing, at hindi namin ito ginagamit muli para sa ibang layunin.",
        ],
      },
      {
        h: "4. Gaano katagal namin ito itinatago",
        p: [
          "Binubura namin ang impormasyon mo agad kapag natapos ang konsultasyon o kapag hiniling mo. Kahit tumagal ang proyekto, binubura namin ito sa sandaling hindi na kailangan.",
          "Ang mga tanong ay itinatago nang pribado (access: private) sa Vercel Blob, at ang data habang ipinapadala ay naka-encrypt gamit ang HTTPS. Kapag binura, nawawala ang mga naka-save na file.",
        ],
      },
      {
        h: "5. Pagbabahagi sa iba pang partido",
        p: [
          "Hindi namin ibinibigay o ibinebenta ang personal na impormasyon mo sa iba. Ang tanging eksepsiyon ay isang legal na kahilingan ng awtoridad ayon sa naaangkop na batas.",
        ],
      },
      {
        h: "6. Mga processor at paglipat ng data sa ibang bansa",
        p: ["Ginagamit namin ang sumusunod na provider para iproseso ang impormasyon para sa Serbisyo."],
        ul: [
          "Vercel Inc. — web hosting at imbakan ng tanong / bansa: Estados Unidos / data: nilalaman ng tanong / paraan: HTTPS transfer / pagtatago: ang panahon sa itaas",
        ],
        p2: ["Kung magpapalit ang provider, ipapaalam namin ito sa patakarang ito."],
      },
      {
        h: "7. Mga karapatan mo",
        p: [
          "Maaari kang humiling na tingnan, itama o burahin ang personal na impormasyon mo, o ipatigil ang pagproseso nito, anumang oras.",
          "Ipadala ang kahilingan sa pamamagitan ng form ng tanong o sa email sa ibaba; i-verify namin ito at aksyunan agad.",
        ],
      },
      {
        h: "8. Cookies at imbakan sa browser",
        p: [
          "Hindi kami gumagamit ng advertising o tracking cookies. Ang napiling wika mo lang ang itinatago sa browser storage (localStorage), at hindi ito kailanman ipinapadala sa server.",
        ],
      },
      {
        h: "9. Pi login at bayad",
        piOnly: true,
        p: [
          "Kung mag-sign in ka gamit ang Pi sa Pi Browser, ang Pi username mo lang ang nakikita namin. Hindi kami kailanman humihingi ng wallet passphrase (24 salita) o private key, at hindi namin ito itinatago.",
          "Ang bayad sa karagdagang rebisyon ay pinoproseso ng Pi Network. Hindi namin natatanggap ang numero ng card o sikreto ng wallet.",
        ],
      },
      {
        h: "10. Seguridad at mga bata",
        p: [
          "Pinoprotektahan namin ang impormasyon mo sa HTTPS encryption sa lahat ng dako, pribadong imbakan ng mga tanong, pinakamaliit na access ng administrator at pinakamaikling pagtatago.",
          "Ang Serbisyo ay hindi para sa mga bata. Hindi kami kusang nangongolekta ng personal na impormasyon mula sa mga batang wala pang 14 taong gulang nang walang pahintulot ng magulang o tagapag-alaga, at binubura namin ito sa sandaling malaman.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Mga Tuntunin ng Serbisyo",
    lead: "Tinutulungan ka ng {brand} na gawing website, web app at Play Store app ang isang ideya. Nasa ibaba nang malinaw kung paano tumatakbo ang trabaho, magkano ito, at kanino ang resulta.",
    updated: "Epektibo Disyembre 13, 2026",
    sections: [
      {
        h: "1. Layunin at mga kahulugan",
        p: [
          "Itinatakda ng mga tuntuning ito ang mga kondisyon sa paggamit ng {brand} (ang \"Serbisyo\"), na pinapatakbo ng The More Co., Ltd. (ang \"Kumpanya\"), at ang mga karapatan at tungkulin ng Kumpanya at ng kliyente.",
          "Ang \"Kliyente\" ay sinumang nagtatanong o nagpapaayos ng app sa pamamagitan ng Serbisyo. Ang \"Resulta\" ay ang app, mga screen, code at settings na ginagawa at ibinibigay ng Kumpanya.",
        ],
      },
      {
        h: "2. Ano ang saklaw ng Serbisyo",
        p: ["Tinutulungan namin ang mga sumusunod."],
        ul: [
          "Paggawa ng one-page site, landing page o custom na web app",
          "Pag-convert ng website mo sa phone app at paglalathala sa Google Play",
          "Paggawa ng app kasama ang pagpaplano, disenyo, development at 17 wika",
        ],
        ulPi: [
          "Pagdaragdag ng Pi login at Pi bayad sa website o app mo na mayroon na",
          "Pag-convert ng website mo sa phone app at paglalathala sa Google Play",
          "Paggawa ng app kasama ang pagpaplano, disenyo, development at 17 wika",
          "Suporta sa pagpaparehistro ng Pi app at pagsusumite sa store",
        ],
        p2: ["Libre ang konsultasyon at tantya."],
      },
      {
        h: "3. Tanong at kontrata",
        p: [
          "Nagpapadala ka ng tanong sa 24/7 online form o sa email, at sinuri namin ito at nagpapadala ng tantya at iskedyul.",
          "Nabubuo ang kontrata kapag sumang-ayon ka sa tantya at iskedyul at nagbayad ng deposito. Makikita mo ang disenyo ng screen bago magsimula ang trabaho.",
        ],
      },
      {
        h: "4. Bayarin at pagbabayad",
        p: [
          "Ang mga presyo ng package ay nagsisimula sa Starter ₩30,000~, Build ₩99,000~ at Full package ₩250,000~. Sa karaniwang website, nagbabayad ka sa KRW o USD, at ang huling halaga at iskedyul ay kinukumpirma sa konsultasyon.",
        ],
        pPi: [
          "Ang mga presyo ng package ay ang base na halaga ng Starter, Build at Full package na kinokonvert sa live na π rate at ipinapakita sa π lang.",
          "Sa loob ng Pi app, sa Pi ka lang nagbabayad. Ang huling halaga at iskedyul ay kinukumpirma sa konsultasyon, at ang halagang π ay sumasabay sa rate.",
        ],
      },
      {
        h: "5. Dalawang kasamang rebisyon at karagdagang rebisyon",
        p: [
          "Bawat package ay may dalawang basic na rebisyon. Ang basic na rebisyon ay pagbabago ng salita, kulay, layout o pag-aayos ng depekto sa loob ng napagkasunduang saklaw.",
          "Pagkatapos noon, ang dagdag na feature o pagbabago sa screen ay binabayaran kada item. Ang isang karagdagang rebisyon ay ₩10,000.",
        ],
        pPi: [
          "Bawat package ay may dalawang basic na rebisyon. Ang basic na rebisyon ay pagbabago ng salita, kulay, layout o pag-aayos ng depekto sa loob ng napagkasunduang saklaw.",
          "Pagkatapos noon, ang dagdag na feature o pagbabago sa screen ay binabayaran kada item sa π, kinokonvert mula sa base na halaga sa live na rate.",
        ],
      },
      {
        h: "6. Ang kooperasyon mo",
        p: [
          "Ibinibigay mo sa oras ang mga materyal, access sa account at feedback na kailangan namin. Kung maantala ang sagot, gumagalaw din ang iskedyul nang ganoon katagal.",
        ],
      },
      {
        h: "7. Kanino ang app at ang mga account",
        p: [
          "Sa iyo ang app, domain at Google Play account. Itinatala namin ang lahat sa account mo at ibinibigay sa iyo ang admin rights.",
          "Malaya mong magagamit ang code na isinusulat namin para patakbuhin ang Resulta. Ang mga open-source library na ginagamit namin ay may sariling lisensya.",
        ],
        pPi: [
          "Sa iyo ang app, domain, Pi app at Google Play account. Itinatala namin ang lahat sa account mo at ibinibigay sa iyo ang admin rights.",
          "Malaya mong magagamit ang code na isinusulat namin para patakbuhin ang Resulta. Ang mga open-source library na ginagamit namin ay may sariling lisensya.",
        ],
      },
      {
        h: "8. Malayang studio at pagsusuri ng platform",
        p: [
          "Ang Kumpanya ay isang malayang studio. Ang Google Play ay trademark ng Google LLC, at wala kaming kaugnayan dito.",
          "Ang pagsusuri ng store ay desisyon ng platform. Hindi namin ginagarantiyahan ang pag-apruba o ranggo.",
        ],
        pPi: [
          "Ang Kumpanya ay isang malayang studio, hindi opisyal na partner ng Pi Network. Ang Pi at Google Play ay trademark ng kanilang may-ari, at wala kaming kaugnayan sa kanila.",
          "Ang pagpaparehistro ng Pi app at pagsusuri ng store ay desisyon ng mga platform. Hindi namin ginagarantiyahan ang pag-apruba o ranggo.",
        ],
      },
      {
        h: "9. Iskedyul, pagkansela at refund",
        p: [
          "Ang nakasaad na tagal ng paggawa ay Starter same day–1 araw, Build 2–4 araw at Full package 3–5 araw (hindi kasama ang review ng store). Maaaring humaba ito dahil sa pagbabago ng patakaran ng platform, pagkaantala ng review o pagbabago ng kahilingan, at ipapaalam namin sa iyo nang maaga.",
          "Maaari kang humiling na itigil namin anumang oras. Ang pagkansela at refund ay sumusunod sa naaangkop na batas at sa mga kondisyong ibinigay nang ipadala mo ang tanong, at ang trabahong nagawa na ay binabayaran.",
        ],
      },
      {
        h: "10. Pananagutan at batas na namamahala",
        p: [
          "Maliban kung dulot ng sinasadya o malaking kapabayaan, hindi mananagot ang Kumpanya sa hindi direktang pagkalugi o nawalang inaasahang tubo na nagmula sa paggamit ng Resulta. Hindi binabawasan ng mga tuntuning ito ang mga karapatang ibinibigay sa iyo ng naaangkop na batas.",
          "Ang mga tuntuning ito ay pinamamahalaan ng batas ng Republic of Korea. Inaayos namin ang mga hindi pagkakaunawaan sa maayos na usapan, at inilalathala namin ang anumang pagbabago sa mga tuntuning ito kasama ang petsa ng bisa sa pahinang ito. Makipag-ugnayan sa amin sa pamamagitan ng form ng tanong o ng email sa ibaba.",
        ],
      },
    ],
  },
};

export default tl;
