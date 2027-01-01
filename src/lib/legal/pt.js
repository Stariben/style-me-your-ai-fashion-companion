import { toSections } from './toSections';

export default {
  terms: {
    updated: 'Última atualização: dezembro de 2026',
    introTitle: 'Estes termos aplicam-se às marcas clientes da StyleMe.',
    intro: 'Regulam o acesso ao espaço das marcas, ao widget de provador virtual e à API. A utilização destes serviços implica a sua aceitação.',
    sections: toSections([
      ['Objeto e público', 'A StyleMe fornece a profissionais da moda um serviço de provador virtual com inteligência artificial, para integrar na sua loja online através de um widget ou de uma API. A oferta destina-se a empresas e não a consumidores.'],
      ['Acesso', 'O acesso é feito por convite, após um pedido de demonstração, e está sujeito à validação da marca. Um pedido de demonstração não vincula nenhuma das partes. A marca garante a exatidão das suas informações e os poderes da pessoa que age em seu nome.'],
      ['Conta, chaves e loja', 'A marca protege as suas credenciais, a chave de API, a chave do widget e as credenciais de acesso à loja, e comunica sem demora qualquer utilização não autorizada.'],
      ['Catálogo e conteúdos', 'A marca mantém os direitos sobre o seu catálogo, imagens e sinais distintivos. Autoriza a StyleMe a importá-los e tratá-los para prestar o serviço e garante que detém os direitos necessários.'],
      ['Obrigações para com os visitantes', 'A marca informa os visitantes sobre o uso do provador virtual e o tratamento da sua foto, dispõe de uma base legal válida, inclusive através da API, e não oferece o serviço a menores sem a autorização exigida. Não o utiliza para fins ilícitos, enganosos ou lesivos para as pessoas.'],
      ['Quotas e limites', 'Cada marca dispõe de uma quota mensal de provas. O widget limita também o número de tentativas por visitante e por hora. As tentativas falhadas podem ser contabilizadas.'],
      ['Condições financeiras', 'O preço, a faturação e a quota aplicáveis são os acordados por escrito com a marca antes da entrada em funcionamento.'],
      ['Resultados gerados por IA', 'As pré-visualizações são indicativas. Não garantem o tamanho, o corte, as cores nem o aspeto real de um artigo. A marca mantém a sua identificação como conteúdos gerados por IA.'],
      ['Disponibilidade e responsabilidade', 'O serviço é fornecido sem garantia de disponibilidade contínua nem de ausência de erros. Na medida permitida por lei, a StyleMe não é responsável por perdas indiretas nem por decisões de compra ou devoluções ligadas às pré-visualizações.'],
      ['Suspensão e cessação', 'A StyleMe pode suspender ou retirar um acesso em caso de incumprimento, abuso ou risco de segurança. A marca pode deixar de utilizar o serviço a qualquer momento, sem prejuízo dos compromissos acordados por escrito.'],
      ['Dados pessoais', 'A Política de Privacidade descreve os tratamentos. Quanto às fotos dos visitantes, a marca é a responsável pelo tratamento e a StyleMe atua por sua conta.'],
      ['Antigas contas de particulares', 'A análise de looks destinada a particulares já não é oferecida. Para qualquer pedido sobre créditos comprados e não utilizados, contacte-nos. Os seus direitos legais mantêm-se inalterados.'],
      ['Alterações e contacto', 'Estes termos podem mudar; pode ser pedida uma nova aceitação aos titulares de uma conta. Para qualquer questão, utilize a página de Contacto.'],
    ]),
  },
  privacy: {
    updated: 'Última atualização: dezembro de 2026',
    commitment: 'Não utilizamos as fotos dos visitantes para treinar os nossos modelos de IA e não vendemos dados pessoais.',
    sections: toSections([
      ['Quem é abrangido e quem é responsável', 'Esta política abrange as pessoas que pedem uma demonstração, os utilizadores do espaço das marcas e os visitantes que experimentam um artigo. A StyleMe é responsável pelo tratamento dos pedidos e das contas. Nas provas na loja de uma marca, a marca é a responsável pelo tratamento e a StyleMe atua por sua conta.'],
      ['Pedidos de demonstração', 'Recolhemos o nome da marca, o seu nome, o seu email profissional, o site, a plataforma e a sua mensagem, unicamente para responder ao seu pedido (diligências pré-contratuais e interesse legítimo). Apenas os nossos administradores têm acesso. Pode pedir a sua eliminação.'],
      ['Contas e lojas das marcas', 'Tratamos o nome e o email da conta, as informações da marca, o catálogo importado, o endereço da loja e as suas credenciais de acesso (segredo encriptado), os dados das chaves e o histórico das provas, para executar o contrato e proteger o serviço.'],
      ['Fotos dos visitantes', 'Com o consentimento do visitante, a sua foto é guardada de forma privada e enviada a um fornecedor de IA para criar a pré-visualização. A marca pode ver o resultado. Não é necessária nenhuma conta.'],
      ['Dados técnicos', 'Para limitar abusos, o widget regista uma impressão digital do endereço IP do visitante, o artigo experimentado e a data. O site utiliza o armazenamento local do navegador para a sessão e as preferências.'],
      ['Destinatários', 'Os dados são tratados pelos nossos fornecedores de alojamento, inteligência artificial e envio de emails, bem como pela Stripe para os pagamentos e pela plataforma de comércio eletrónico da marca (Shopify, WooCommerce ou PrestaShop) para importar o catálogo. Alguns podem estar situados fora da União Europeia.'],
      ['Prazos de conservação', 'Um resultado de prova deixa de poder ser consultado no espaço das marcas quando termina o prazo escolhido pela marca (30 dias por defeito). Isto não garante a eliminação física do ficheiro, e as fotos enviadas não são apagadas automaticamente. Pode pedir a sua eliminação através da página de Contacto. Os pedidos de demonstração e as contas são conservados enquanto forem necessários para a sua finalidade ou até à sua eliminação.'],
      ['Os seus direitos', 'Pode pedir o acesso, a retificação, o apagamento, a limitação e a portabilidade, opor-se ao tratamento ou retirar o seu consentimento. Um visitante pode dirigir-se à marca ou a nós. Pode também apresentar uma reclamação à autoridade de proteção de dados (em França, a CNIL).'],
      ['Eliminação de uma conta', 'As definições da conta permitem exportar os dados e eliminar a conta, a marca, o catálogo e o histórico das provas. O acesso aos ficheiros é então cortado; a sua eliminação física pode ser pedida através da página de Contacto.'],
      ['Antigas contas de particulares', 'As fotos e análises das contas antigas continuam a poder ser exportadas e eliminadas nas definições da conta. Os comprovativos de pagamento e de renúncia ao direito de retratação (identificador, email, pacote, referência, data, língua, endereço IP) são conservados durante 5 anos.'],
    ]),
  },
};