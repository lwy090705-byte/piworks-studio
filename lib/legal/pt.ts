import type { LegalDict } from "./types";

const pt: LegalDict = {
  code: "pt",
  label: "Português",
  navPrivacy: "Política de privacidade",
  navTerms: "Termos de serviço",
  back: "Voltar ao início",
  opTitle: "Informações da empresa",
  opCompany: "Empresa",
  opCeo: "Representante",
  opBiz: "Número de registro",
  opContact: "Contato",
  opOfficer: "Encarregado de dados",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "Formulário 24 h ou lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Política de privacidade",
    lead: "{brand} coleta apenas as informações necessárias para uma consulta de criação e as apaga assim que a consulta termina.",
    updated: "Em vigor em 13 de dezembro de 2026",
    sections: [
      {
        h: "1. Abrangência",
        p: [
          "Esta política explica como {brand} (piworks-studio.vercel.app, o «Serviço»), operada pela The More Co., Ltd. (a «Empresa»), trata os dados que você envia pelo formulário de consulta disponível 24 horas.",
          "Seguimos as leis de privacidade aplicáveis e coletamos apenas o necessário para a consulta. Se esta política mudar, publicamos a alteração e sua data de vigência nesta página.",
        ],
      },
      {
        h: "2. Quais dados coletamos",
        p: ["Ao enviar uma consulta, recebemos:"],
        ul: [
          "Obrigatório — seu nome ou o da empresa",
          "Obrigatório — e-mail ou telefone",
          "Obrigatório — descrição do app que você quer",
          "Obrigatório — o pacote de interesse",
          "Opcional — se quer uma ligação (somente se marcar)",
          "Automático — idioma e modo de exibição",
        ],
        p2: [
          "Seu endereço IP e dados do navegador podem aparecer brevemente nos registros do provedor de hospedagem. Usamos isso apenas para operar o Serviço e evitar abusos.",
        ],
      },
      {
        h: "3. Para que usamos",
        p: [
          "Usamos seus dados para responder com orçamento e consulta, informar o cronograma e manter o histórico do contato.",
          "Não usamos para publicidade ou marketing, nem reutilizamos para outra finalidade.",
        ],
      },
      {
        h: "4. Por quanto tempo guardamos",
        p: [
          "Apagamos seus dados sem demora quando a consulta termina ou quando você pede. Mesmo em projetos longos, excluímos assim que deixam de ser necessários.",
          "As consultas ficam armazenadas de forma privada (private) no Vercel Blob, e os dados em trânsito são criptografados com HTTPS. Ao excluir, os arquivos guardados são removidos.",
        ],
      },
      {
        h: "5. Compartilhamento com terceiros",
        p: [
          "Não fornecemos nem vendemos seus dados pessoais a terceiros. A única exceção é um pedido legal de autoridades conforme a lei.",
        ],
      },
      {
        h: "6. Operadores e transferência internacional",
        p: ["Usamos o provedor abaixo para tratar as informações do Serviço."],
        ul: [
          "Vercel Inc. — hospedagem web e armazenamento das consultas / país: Estados Unidos / dados: conteúdo da consulta / método: transferência HTTPS / retenção: o período acima",
        ],
        p2: ["Se o provedor mudar, avisamos nesta política."],
      },
      {
        h: "7. Seus direitos",
        p: [
          "Você pode pedir a qualquer momento acesso, correção ou exclusão dos seus dados, ou a suspensão do tratamento.",
          "Envie o pedido pelo formulário ou pelo e-mail abaixo; verificamos e agimos sem demora.",
        ],
      },
      {
        h: "8. Cookies e armazenamento do navegador",
        p: [
          "Não usamos cookies de publicidade ou rastreamento. Apenas o idioma escolhido fica no armazenamento do navegador (localStorage) e nunca é enviado ao servidor.",
        ],
      },
      {
        h: "9. Login e pagamentos com Pi",
        piOnly: true,
        p: [
          "Se você entrar com Pi no Pi Browser, vemos apenas seu nome de usuário Pi. Nunca pedimos nem guardamos a frase de recuperação da carteira (24 palavras) ou a chave privada.",
          "Os pagamentos de revisões extras são processados pela Pi Network. Nunca recebemos número de cartão ou segredos da carteira.",
        ],
      },
      {
        h: "10. Segurança e crianças",
        p: [
          "Protegemos seus dados com criptografia HTTPS em todo o percurso, armazenamento privado das consultas, acesso mínimo de administradores e retenção mínima.",
          "O Serviço não é destinado a crianças. Não coletamos dados de menores de 14 anos sem o consentimento do responsável e os excluímos assim que soubermos.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Termos de serviço",
    lead: "{brand} transforma uma ideia em site, web app e app para a Play Store. Aqui está como o trabalho funciona, quanto custa e de quem é o resultado.",
    updated: "Em vigor em 13 de dezembro de 2026",
    sections: [
      {
        h: "1. Objetivo e definições",
        p: [
          "Estes termos regem o uso de {brand} (o «Serviço»), operada pela The More Co., Ltd. (a «Empresa»), e os direitos e deveres da Empresa e do cliente.",
          "«Cliente» é quem consulta ou contrata um app pelo Serviço. «Entrega» é o app, as telas, o código e as configurações que a Empresa cria e entrega.",
        ],
      },
      {
        h: "2. O que o Serviço inclui",
        p: ["Ajudamos com o seguinte."],
        ul: [
          "Criar um site de uma página, landing page ou web app sob medida",
          "Transformar seu site em app de celular e publicar no Google Play",
          "Criar um app com planejamento, design, desenvolvimento e 12 idiomas",
        ],
        ulPi: [
          "Adicionar login e pagamentos Pi ao seu site ou app",
          "Transformar seu site em app de celular e publicar no Google Play",
          "Criar um app com planejamento, design, desenvolvimento e 12 idiomas",
          "Apoiar o registro no Pi e o envio à loja",
        ],
        p2: ["A consulta e o orçamento são gratuitos."],
      },
      {
        h: "3. Consulta e contrato",
        p: [
          "Você envia a consulta pelo formulário 24 h ou por e-mail, e revisamos o conteúdo e enviamos orçamento e cronograma.",
          "O contrato é formado quando você aceita o orçamento e o cronograma e paga o sinal. Mostramos as telas antes de começar.",
        ],
      },
      {
        h: "4. Preços e pagamento",
        p: [
          "Os preços partem de Inicial ₩30,000~, Criação ₩99,000~ e Pacote completo ₩250,000~. Em um site comum o pagamento é em KRW ou USD, e o valor final e o cronograma são confirmados na consulta.",
        ],
        pPi: [
          "Os preços são os valores base de Inicial, Criação e Pacote completo convertidos pela cotação π ao vivo e mostrados somente em π.",
          "Dentro de um app Pi o pagamento é somente em Pi. O valor final e o cronograma são confirmados na consulta, e o valor em π muda com a cotação.",
        ],
      },
      {
        h: "5. Duas revisões incluídas e revisões extras",
        p: [
          "Todos os pacotes incluem duas revisões básicas. Revisão básica é alterar textos, cores, layout ou corrigir um defeito dentro do escopo combinado.",
          "Depois disso, funções adicionais ou mudanças de tela são cobradas por item. Uma revisão extra custa ₩10,000.",
        ],
        pPi: [
          "Todos os pacotes incluem duas revisões básicas. Revisão básica é alterar textos, cores, layout ou corrigir um defeito dentro do escopo combinado.",
          "Depois disso, funções adicionais ou mudanças de tela são cobradas por item em π, convertidos da base pela cotação ao vivo.",
        ],
      },
      {
        h: "6. Sua colaboração",
        p: [
          "Você fornece os materiais, o acesso às contas e o retorno necessários no prazo. Se uma resposta atrasar, o cronograma desloca na mesma medida.",
        ],
      },
      {
        h: "7. Dono do app e das contas",
        p: [
          "O site, o domínio e a conta do Google Play são seus. Registramos tudo na sua conta e entregamos os direitos de administração.",
          "Você pode usar livremente o código que escrevemos para operar a entrega. Bibliotecas de código aberto mantêm suas próprias licenças.",
        ],
      },
      {
        h: "8. Estúdio independente e análise das plataformas",
        p: [
          "A Empresa é um estúdio independente, não um parceiro oficial de nenhuma plataforma. Google Play e outros nomes são marcas de seus titulares, e não alegamos vínculo com eles.",
          "A análise da loja é decidida pela plataforma. Não garantimos aprovação nem posição.",
        ],
        pPi: [
          "A Empresa é um estúdio independente, não um parceiro oficial da Pi Network. Pi e Google Play são marcas de seus titulares, e não alegamos vínculo com eles.",
          "O registro no Pi e a análise da loja são decididos pelas plataformas. Não garantimos aprovação nem posição.",
        ],
      },
      {
        h: "9. Cronograma, cancelamento e reembolso",
        p: [
          "Os prazos são Inicial no mesmo dia–1 dia, Criação 2–4 dias e Pacote completo 3–5 dias (sem a análise da loja). Mudanças de política, atrasos na análise ou alterações no pedido podem ampliá-los, e avisamos antes.",
          "Você pode pedir a interrupção a qualquer momento. Cancelamento e reembolso seguem a lei aplicável e as condições informadas no pedido, e o que já foi feito é acertado.",
        ],
      },
      {
        h: "10. Responsabilidade e lei aplicável",
        p: [
          "Salvo dolo ou culpa grave, a Empresa não responde por danos indiretos nem lucros cessantes decorrentes do uso da entrega. Estes termos não reduzem direitos previstos na lei.",
          "Estes termos seguem as leis da República da Coreia. Resolvemos disputas por diálogo de boa-fé e publicamos qualquer alteração com a data nesta página. Contato: formulário ou e-mail abaixo.",
        ],
      },
    ],
  },
};

export default pt;
