# DJ Nights — Remake

Recriação jogável, em um único `index.html`, do clássico Flash de 2000.

## Estrutura inspirada no original
- **Imersão em tela cheia**: cada lugar é uma tela única e focada, sem página rolando por trás — no mapa só o mapa (com a ficha do lugar ao lado ou abaixo da cidade), no loft só o loft, na festa só a festa. HUD mínima em pílulas no topo e navegação em dock inferior; a dock não aparece no mapa nem durante o set. Loja, maleta e lista de festas rolam apenas dentro da própria tela.
- **Pista em destaque**: a arte e a plateia ficam livres, com reações, medidores e objetivos fora da ilustração. Os toca-discos **A** e **B** ficam em lados fixos, com vinil, braço e luz indicando qual deles está tocando. Arraste o crossfader para o outro lado, clique nele ou use Espaço fora dos controles para fazer a virada. Durante o set, Party e Groove aparecem no topo; pausa, som e boost ficam no mixer. As dez luzes no rodapé da cabine indicam a energia restante do DJ: verde (7–10), amarelo (4–6) e vermelho (0–3, sem luzes acesas no zero). A maleta vira uma gaveta de vinis acoplada à cabine, com capas próprias e discos ordenados por gênero e energia. Use as setas ou deslize para folhear; selecione uma capa para carregar o disco.
- **Mapa da cidade** clicável: loft, 4 lojas, 10 festas em casa, 10 clubes e o Mystery Club escondido. O trajeto pontilhado usa as ruas e as duas pontes; entre no loft para acessar a maleta e descansar.
- **Dia/noite**: de manhã as lojas abrem; à noite, festas e clubes. Dormir avança o dia e restaura a energia.
- **Capas de vinil**: as quatro lojas mostram na prateleira, na vitrine e no balcão as mesmas artes dos discos que aparecem na gaveta durante o set.
- **Vendedores** com nome, rosto e falas próprias em cada loja (House, Trance, Drum 'n' Bass e Hardcore): comentam previews e compras, dão dicas e vendem boost de pista.
- **Hosts** em cada festa/clube: recebem o DJ na porta com o boato do gosto da pista, reagem durante o set, dão o veredito no fim e podem entregar convites de clube.
- **Dois toca-discos**: um disco toca enquanto o próximo fica **em espera** no outro deck. Cada faixa tem duração e **tempo restante** visível; a virada pode ser manual (crossfade com bônus perto do fim, vaia se cortar cedo demais) ou automática. Se o disco acabar sem próximo em espera, a pista vaia o silêncio e o party meter cai.
- **Groove meter + party meter** em tempo real, pista animada que muda com o humor da multidão (dançando, mãos pro alto, vaiando), **aplausos, gritos e vaias** sintetizados, confete nas faixas explosivas e boost de pista para o momento crítico.
- Início igual ao guest do original: $100, respeito 0, energia 15. Discos básicos custam $22–$30, então os $100 iniciais compram 4 básicos de estilos diferentes ($88) ou 3 básicos mais fortes (até $90); níveis superiores custam $38–$50, $58–$74 e $82–$104.
- Gosto escondido de cada pista (pesos por estilo, como nos dados do arquivo guest), cachê, respeito, clubes em dias específicos da semana e Mystery Club após vencer em 5 clubes diferentes.

**Festas em casa**: além da Laje e do Porão do Tio Zé, as outras oito festas têm cenário próprio na chegada e durante o set. Clique no anfitrião para interromper a atividade dele e ouvir uma dica sobre a pista. A arte e os anfitriões mudam, mas as regras de pontuação das oito festas permanecem as mesmas.

**Subversion**: a primeira boate abre na segunda à noite. Fale com Nina na porta. A **Costura** dá bônus por viradas manuais consecutivas na batida; no automático, o som continua sem esse bônus.

**Round House** abre na terça à noite. A roda pede mudanças de gênero ou energia para o próximo disco, sempre com uma opção que já está na maleta. Atender ao pedido rende bônus, mesmo usando a troca automática.

**Beta Version** abre na quarta à noite. O painel da Luna acende quando dois gêneros se encontram numa virada e a pista ouve os dois discos. O mesmo par só vale uma vez, mesmo ao contrário. Três pares fecham o circuito, uma meta extra que não substitui o party meter.

**First Knight** abre na quinta à noite. Antes de soltar o som, você pode reservar um disco na maleta para a quinta ou sexta faixa. Se a pista ouvir a surpresa no último ato, o refletor se abre e o party meter sobe. Tocar o disco cedo não encerra o set, mas gasta a surpresa.

**Good Night** abre na sexta à noite. O primeiro disco que conquista a pista vira o favorito. Faça a pista ouvir outros dois discos diferentes, depois traga a favorita de volta para ganhar o bis. Cinco clubes diferentes vencidos valem o convite do Mystery Club no sábado, sem exigir mais respeito.

**Mystery Club** é o final da carreira. Ganhe um selo em cada ato: acolha com energia até 5, mude de gênero sem silêncio e feche com um disco inédito de energia 7+ ou com o bis da abertura depois de dois outros discos diferentes. Os três selos, a meta do party meter e a média de faixas completam a carreira; depois a cidade continua aberta.

## O que é novo / sem paywall
- Tudo liberado pela progressão do jogo — nada atrás de pagamento.
- Arte, personagens, textos e loops recriados do zero: nenhum arquivo do jogo original é usado. Loops e sons da multidão são sintetizados em WebAudio, com crossfade real entre os dois decks.
- No loft, o **Caderninho da carreira** mostra a agenda semanal, os requisitos de entrada e os clubes vencidos. O Roteiro do mapa sugere o próximo destino, sem uma ordem obrigatória. São cinco vitórias em clubes diferentes para o convite secreto; repetir um clube não dá outro carimbo. O jogo também registra o que cada pista amou ou odiou.
- Oferta do dia, venda de discos, seguro contra disco roubado, pausa durante o set e save automático no navegador (saves antigos são migrados).
- Interface em português e responsiva.

## Como jogar
Abra `index.html` no navegador.

### Levar a carreira para outra pasta ou versão
1. Onde sua carreira aparece, entre no **Loft → Backup da carreira → Baixar backup da carreira**. Guarde o arquivo JSON.
2. Em outra cópia do jogo, escolha **Restaurar carreira** na abertura, ou use **Backup da carreira** no loft.
3. Selecione o JSON, confira o resumo e confirme. Se já existir uma carreira nessa cópia, baixe o backup dela antes de substituí-la.

Não precisa de conta, servidor ou conexão. Abrir um ZIP extraído em outra pasta pode mostrar só a tela inicial, pois o navegador pode guardar o progresso em separado para cada caminho. Se a cópia antiga não tiver a opção de backup, guarde uma cópia do HTML antigo e coloque o HTML novo no caminho exato onde abriu o jogo antes. Abra no mesmo navegador e perfil e, **se a carreira aparecer**, exporte o JSON. Mover para outra pasta por si só não transfere o progresso.
