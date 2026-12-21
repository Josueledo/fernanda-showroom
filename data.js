/* Catálogo da Fernanda Showroom — fotos do Instagram @fernanda_showroom.
   Nomes, marcas e preços são de exemplo: edite aqui para atualizar o site. */
window.FS = {
  /* Condições da loja (exemplo: confirme com a Fernanda) */
  LOJA: {pix:5, parcelas:4, cupom:'BEMVINDA10', cupomDesc:10},
  CATS: [
    {n:'Vestidos',  slug:'vestidos',  img:'tricot-1'},
    {n:'Conjuntos', slug:'conjuntos', img:'offwhite-1'},
    {n:'Calças',    slug:'calcas',    img:'flare-1'},
    {n:'Blusas',    slug:'blusas',    img:'croche-1'},
    {n:'Fitness',   slug:'fitness',   img:'fitness-1'}
  ],
  P: [
    {id:1, n:'Conjunto Renda Off-white', brand:'Fernanda Showroom', cat:'Conjuntos', p:459.9, old:529.9, img:['renda-1','renda-2','renda-3','renda-4'], best:1, isNew:1, badge:'Novo', r:86,
     d:'Top tomara que caia com recorte e saia longa de renda com fenda. Leve, romântico e perfeito para o verão.', c:[['Off-white','#efe8dc']], sizes:['P','M','G']},
    {id:2, n:'Vestido Longo Tricot Nude', brand:'Fernanda Showroom', cat:'Vestidos', p:389.9, old:449.9, img:['tricot-1','tricot-2','tricot-3'], best:1, badge:'Mais vendido', r:124,
     d:'Tricot macio com saia evasê e costas vazadas. Elegante do dia à noite.', c:[['Nude','#c9a98a'],['Preto','#171615']], sizes:['P','M','G','GG']},
    {id:3, n:'Conjunto Pantalona Off-white', brand:'Fernanda Showroom', cat:'Conjuntos', p:419.9, img:['offwhite-1','offwhite-2','offwhite-3','offwhite-4'], best:1, r:72,
     d:'Top frente única com recorte e calça pantalona de cintura alta, com caimento fluido.', c:[['Off-white','#ece3cf']], sizes:['PP','P','M','G']},
    {id:4, n:'Calça Jeans Flare OPEN', brand:'OPEN', cat:'Calças', p:329.9, old:389.9, img:['flare-1','flare-2','flare-3'], best:1, r:138,
     d:'Jeans de lavagem média, cintura alta e modelagem flare que alonga a silhueta.', c:[['Jeans médio','#5f7ea3'],['Jeans claro','#9fb4cc']], sizes:['PP','P','M','G','GG']},
    {id:5, n:'Vestido Midi Poá com Fenda', brand:'Fernanda Showroom', cat:'Vestidos', p:299.9, old:349.9, img:['poa-1','poa-2'], best:1, isNew:1, badge:'Novo', r:41,
     d:'Estampa de poá em preto e branco, babados e fenda lateral. Um clássico com movimento.', c:[['Preto e branco','#e9e5df']], sizes:['P','M','G']},
    {id:6, n:'Conjunto Alfaiataria Roxo', brand:'Fernanda Showroom', cat:'Conjuntos', p:549.9, old:629.9, img:['roxo-1'], best:1, r:37,
     d:'Corset de alfaiataria com recorte e calça reta de cintura alta. Presença em qualquer evento.', c:[['Roxo','#6d2f7b']], sizes:['P','M','G']},
    {id:7, n:'Vestido Longo Babados Lima', brand:'Fernanda Showroom', cat:'Vestidos', p:589.9, img:['lima-1'], best:1, badge:'Festa', r:29,
     d:'Tomara que caia em cetim com babados em cascata. Para casamentos e festas à noite.', c:[['Verde lima','#c6cf4a']], sizes:['P','M','G']},
    {id:8, n:'Calça Pantalona Rosé', brand:'OPEN', cat:'Calças', p:279.9, old:329.9, img:['pantalona-1','pantalona-2'], best:1, r:58,
     d:'Sarja leve em tom rosé, cintura alta e pernas amplas. Combina com regata branca e rasteira.', c:[['Rosé','#c79a86'],['Areia','#d5c3a8']], sizes:['PP','P','M','G','GG']},
    {id:9, n:'Vestido Longo Estampado', brand:'Fernanda Showroom', cat:'Vestidos', p:439.9, img:['animal-1'], r:33,
     d:'Tecido fluido com estampa animal discreta, mangas longas e decote V.', c:[['Estampado','#8a7a63']], sizes:['P','M','G']},
    {id:10, n:'Vestido Longo Listrado', brand:'Fernanda Showroom', cat:'Vestidos', p:349.9, img:['listrado-1'], isNew:1, r:24,
     d:'Listras em rosa e off-white, decote tomara que caia e saia ampla.', c:[['Rosa','#d7577e']], sizes:['P','M','G']},
    {id:11, n:'Vestido Paetê Prata', brand:'Fernanda Showroom', cat:'Vestidos', p:629.9, img:['paete-1'], badge:'Festa', r:19,
     d:'Paetê prateado com caimento sereia. Brilho na medida certa para a noite.', c:[['Prata','#a9a7a2']], sizes:['P','M','G']},
    {id:12, n:'Vestido Midi Preto', brand:'Fernanda Showroom', cat:'Vestidos', p:319.9, img:['preto-1'], r:47,
     d:'Vestido midi preto de manga longa, básico curinga para todas as estações.', c:[['Preto','#171615']], sizes:['P','M','G','GG']},
    {id:13, n:'Cropped de Crochê', brand:'Fernanda Showroom', cat:'Blusas', p:159.9, old:189.9, img:['croche-1'], isNew:1, r:52,
     d:'Crochê artesanal branco com gola alta e amarração. Fica lindo com jeans ou saia.', c:[['Branco','#f4f1ea']], sizes:['P','M','G']},
    {id:14, n:'Conjunto Fitness Preto', brand:'Fernanda Showroom', cat:'Fitness', p:189.9, old:229.9, img:['fitness-1','fitness-2'], r:66,
     d:'Top nadador e short de compressão em tecido com proteção e secagem rápida.', c:[['Preto','#171615']], sizes:['P','M','G']}
  ],
  LOOKS: [[2,'tricot-2','Serra'],[8,'pantalona-1','Mar'],[4,'flare-3','Campo'],[5,'poa-1','Noite'],[14,'fitness-2','Salvador'],[9,'animal-1','Evento']],
  INSTA: [['renda-4','DU0--drEU2r'],['tricot-3','DcE9LdRES5w'],['flare-2','DgTdgb-jAmY'],['offwhite-3','Dc9e532CSEv'],['pantalona-2','DXhN0GVkQt4'],['roxo-1','DZGsUbOjBQU']]
};
