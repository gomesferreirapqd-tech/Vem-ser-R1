window.SABE_BANK = [
  {
    slug: 'cardiologia',
    name: 'Cardiologia',
    materias: [
      {
        slug: 'iamcsst',
        name: 'IAMCSST',
        cards: [
          { id: 'c_iam_1', topic: 'IAMCSST', q: 'Qual o tempo alvo porta-balão e porta-agulha no IAMCSST?', a: 'Porta-balão <= 90 min (<= 120 min se transferência) e porta-agulha (fibrinólise) <= 30 min.', tip: 'Se a transferência passar de 120 min, faça fibrinólise imediata.' },
          { id: 'c_iam_2', topic: 'IAMCSST', q: 'Quais as 4 classes obrigatórias na alta após IAM (sem contraindicação)?', a: 'AAS + inibidor P2Y12, estatina de alta potência, betabloqueador e IECA/BRA.', tip: 'Espironolactona entra se FEVE <= 40% com IC ou diabetes.' },
          { id: 'c_iam_3', topic: 'IAMCSST', q: 'Como reconhecer IAM de ventrículo direito e o que é contraindicado?', a: 'IAM inferior (DII, DIII, aVF) + hipotensão + turgência jugular com pulmões limpos + supra em V3R/V4R. Contraindicados: nitratos e diuréticos.', tip: 'Conduta imediata no IAM de VD: expansão volêmica com cristaloide.' },
          { id: 'c_iam_4', topic: 'IAMCSST', q: 'Quais os critérios de reperfusão após trombólise no IAMCSST?', a: 'Redução >= 50% do supradesnivelamento de ST em 60–90 min, melhora da dor e arritmia de reperfusão (RIVA).', tip: 'Se não reperfundiu em 60–90 min: angioplastia de resgate imediata.' }
        ]
      },
      {
        slug: 'insuficiencia-cardiaca',
        name: 'Insuficiência Cardíaca',
        cards: [
          { id: 'c_ic_1', topic: 'Insuficiência Cardíaca', q: 'Quais os 4 pilares farmacológicos que reduzem mortalidade na ICFEr?', a: '1) IECA/BRA ou INRA (sacubitril-valsartana); 2) Betabloqueador (carvedilol, bisoprolol ou succinato de metoprolol); 3) Espironolactona; 4) iSGLT2.', tip: 'Furosemida alivia congestão, mas NÃO reduz mortalidade.' },
          { id: 'c_ic_2', topic: 'Insuficiência Cardíaca', q: 'Como classificar os perfis hemodinâmicos A, B, C e L na IC aguda?', a: 'A: quente e seco; B: quente e congesto (mais comum); C: frio e congesto; L: frio e seco.', tip: 'Perfil B trata com diurético EV + vasodilatador; Perfil C precisa de inotrópico (dobutamina).' },
          { id: 'c_ic_3', topic: 'Insuficiência Cardíaca', q: 'Quando suspender ou reduzir o betabloqueador na IC descompensada?', a: 'No choque cardiogênico ou perfil C com hipoperfusão grave/necessidade de inotrópico.', tip: 'No perfil B (quente e congesto), mantenha o betabloqueador se já usava.' },
          { id: 'c_ic_4', topic: 'Insuficiência Cardíaca', q: 'Qual o corte de BNP/NT-proBNP que praticamente exclui IC aguda na dispneia?', a: 'BNP < 100 pg/mL ou NT-proBNP < 300 pg/mL.', tip: 'Obesidade pode reduzir falsamente o BNP; DRC e idade avançada elevam.' }
        ]
      },
      {
        slug: 'fibrilacao-atrial',
        name: 'Fibrilação Atrial',
        cards: [
          { id: 'c_fa_1', topic: 'Fibrilação Atrial', q: 'Qual escore indica anticoagulação na FA não valvar e qual o corte?', a: 'CHA₂DS₂-VASc >= 2 em homens ou >= 3 em mulheres indica anticoagulação oral (DOAC preferencial).', tip: 'Estenose mitral moderada/grave ou prótese mecânica: usar varfarina, nunca DOAC.' },
          { id: 'c_fa_2', topic: 'Fibrilação Atrial', q: 'Qual a conduta imediata na FA com instabilidade hemodinâmica?', a: 'Cardioversão elétrica sincronizada imediata (após sedação/analgesia se consciente).', tip: 'Os 5 Ds de instabilidade: Dor torácica, Dispneia/EAP, Diminuição da PA, Diminuição da consciência.' },
          { id: 'c_fa_3', topic: 'Fibrilação Atrial', q: 'Quando é seguro cardioverter eletivamente uma FA sem ecocardiograma transesofágico?', a: 'Se início comprovado < 48 horas OU após 3 semanas consecutivas de anticoagulação plena.', tip: 'Após qualquer cardioversão, manter anticoagulação por pelo menos 4 semanas.' },
          { id: 'c_fa_4', topic: 'Fibrilação Atrial', q: 'Qual a meta de frequência cardíaca no controle leniente da FA estável?', a: 'FC em repouso < 110 bpm (usando betabloqueador ou bloqueador de canal de cálcio não diidropiridínico).', tip: 'Se houver ICFEr, evite verapamil e diltiazem (use betabloqueador ou digoxina).' }
        ]
      },
      {
        slug: 'crise-hipertensiva',
        name: 'Crise Hipertensiva',
        cards: [
          { id: 'c_has_1', topic: 'Crise Hipertensiva', q: 'Qual a diferença entre emergência e urgência hipertensiva?', a: 'Emergência tem lesão aguda de órgão-alvo e exige droga EV imediata; urgência não tem lesão aguda e trata com medicação VO.', tip: 'Na pseudocrise (dor/ansiedade), trate a causa base sem baixar a PA agressivamente.' },
          { id: 'c_has_2', topic: 'Crise Hipertensiva', q: 'Quanto reduzir a PA na 1ª hora na maioria das emergências hipertensivas?', a: 'No máximo 20% a 25% da PAM na 1ª hora (evitando hipoperfusão cerebral/coronariana).', tip: 'Exceções que exigem queda rápida: dissecção de aorta, EAP hipertensivo e pré-trombólise no AVC.' },
          { id: 'c_has_3', topic: 'Crise Hipertensiva', q: 'Na dissecção aguda de aorta, qual droga dar primeiro e quais as metas?', a: 'Betabloqueador EV primeiro (esmolol/metoprolol) para FC < 60 bpm, depois nitroprussiato para PAS 100–120 mmHg.', tip: 'Nunca dê vasodilatador antes do betabloqueador (evita taquicardia reflexa).' },
          { id: 'c_has_4', topic: 'Crise Hipertensiva', q: 'Qual a droga de escolha no edema agudo de pulmão hipertensivo?', a: 'Nitroglicerina EV (ou nitroprussiato) + furosemida EV + VNI (CPAP/BiPAP).', tip: 'VNI reduz necessidade de intubação e mortalidade no EAP cardiogênico.' }
        ]
      },
      {
        slug: 'pcr',
        name: 'Parada Cardiorrespiratória (PCR)',
        cards: [
          { id: 'c_pcr_1', topic: 'PCR', q: 'Quais são os ritmos chocáveis e os não chocáveis da PCR?', a: 'Chocáveis: FV e TV sem pulso. Não chocáveis: Assistolia e AESP.', tip: 'Na assistolia, cheque o protocolo da linha reta (Cabos, Ganho e Derivação).' },
          { id: 'c_pcr_2', topic: 'PCR', q: 'Quando administrar adrenalina na PCR em ritmo não chocável vs chocável?', a: 'Não chocável: o mais rápido possível (1 mg EV a cada 3–5 min). Chocável: após o 2º choque.', tip: 'Amiodarona (300 mg, depois 150 mg) entra após o 3º choque na FV/TVsp refratária.' },
          { id: 'c_pcr_3', topic: 'PCR', q: 'Quais os parâmetros de uma RCP de alta qualidade no adulto?', a: 'Frequência 100–120/min, profundidade 5–6 cm, retorno total do tórax, mínimas interrupções e troca de socorrista a cada 2 min.', tip: 'Com via aérea avançada: 1 ventilação a cada 6 segundos (10/min) sem pausar compressões.' },
          { id: 'c_pcr_4', topic: 'PCR', q: 'Quais são os 5 Hs e 5 Ts das causas reversíveis de PCR?', a: '5 Hs: Hipovolemia, Hipóxia, H+ (acidose), Hipo/Hipercalemia, Hipotermia. 5 Ts: Tensão (pneumotórax), Tamponamento, Toxinas, Trombose pulmonar (TEP) e Trombose coronária (IAM).', tip: 'Na AESP com QRS largo e histórico renal, pense logo em hipercalemia.' }
        ]
      }
    ]
  },
  {
    slug: 'cirurgia',
    name: 'Cirurgia',
    materias: [
      {
        slug: 'atls-trauma',
        name: 'ATLS e Trauma',
        cards: [
          { id: 'cir_t_1', topic: 'ATLS e Trauma', q: 'Qual a sequência do atendimento inicial do politraumatizado (ATLS)?', a: 'A (Via aérea + coluna cervical), B (Respiração), C (Circulação + controle de hemorragia), D (Disfunção neurológica), E (Exposição + evitar hipotermia).', tip: 'Hemorragia externa exsanguinante controla-se imediatamente (X-ABCDE).' },
          { id: 'cir_t_2', topic: 'ATLS e Trauma', q: 'Qual a conduta imediata no pneumotórax hipertensivo?', a: 'Descompressão imediata com agulha (4º/5º EIC linha axilar média/anterior em adultos) seguida de drenagem torácica em selo d’água.', tip: 'Diagnóstico é clínico (hipotensão + turgência jugular + MV abolido); nunca espere RX.' },
          { id: 'cir_t_3', topic: 'ATLS e Trauma', q: 'O que compõe a tríade de Beck no tamponamento cardíaco?', a: 'Hipotensão, turgência jugular e bulhas cardíacas abafadas.', tip: 'Conduta de alívio: pericardiocentese (ou toracotomia de reanimação se trauma penetrante).' },
          { id: 'cir_t_4', topic: 'ATLS e Trauma', q: 'Trauma abdominal fechado com instabilidade hemodinâmica e FAST positivo: qual a conduta?', a: 'Laparotomia exploradora imediata.', tip: 'Ácido tranexâmico deve ser feito nas primeiras 3 horas do trauma hemorrágico.' }
        ]
      },
      {
        slug: 'apendicite-aguda',
        name: 'Apendicite Aguda',
        cards: [
          { id: 'cir_ap_1', topic: 'Apendicite Aguda', q: 'Qual a evolução clássica da dor na apendicite aguda?', a: 'Dor visceral periumbilical/epigástrica que migra para a fossa ilíaca direita (ponto de McBurney).', tip: 'Blumberg positivo (dor à descompressão brusca) indica irritação peritoneal.' },
          { id: 'cir_ap_2', topic: 'Apendicite Aguda', q: 'Qual o exame de imagem de escolha na suspeita de apendicite em gestantes e crianças?', a: 'Ultrassonografia de abdome primeiro; na gestante, se inconclusiva, RNM sem contraste.', tip: 'Em adultos não gestantes, o exame mais acurado é a TC de abdome.' },
          { id: 'cir_ap_3', topic: 'Apendicite Aguda', q: 'O que são os sinais de Rovsing e de Dunphy?', a: 'Rovsing: dor na FID ao palpar a FIE. Dunphy: piora da dor na FID ao tossir.', tip: 'Sinal do psoas sugere apêndice retrocecal; obturador sugere apêndice pélvico.' },
          { id: 'cir_ap_4', topic: 'Apendicite Aguda', q: 'Qual a conduta na apendicite complicada com abscesso bloqueado > 4 cm sem peritonite difusa?', a: 'Antibioticoterapia EV + drenagem percutânea guiada por imagem (e apendicectomia de intervalo depois, se indicado).', tip: 'Se peritonite difusa ou instabilidade: cirurgia imediata.' }
        ]
      },
      {
        slug: 'colecistite-colangite',
        name: 'Colecistite e Colangite',
        cards: [
          { id: 'cir_vb_1', topic: 'Colecistite e Colangite', q: 'Quais os achados clássicos da colecistite aguda no exame físico e no USG?', a: 'Sinal de Murphy (parada da inspiração ao palpar HCD) + USG com cálculo impactado, parede > 3–4 mm e líquido pericolecístico.', tip: 'Tratamento padrão: antibiótico + colecistectomia videolaparoscópica precoce.' },
          { id: 'cir_vb_2', topic: 'Colecistite e Colangite', q: 'O que define a tríade de Charcot e a pêntade de Reynolds na colangite?', a: 'Charcot: febre + icterícia + dor em HCD. Reynolds: Charcot + hipotensão + confusão mental.', tip: 'Colangite grave exige antibiótico + descompressão biliar urgente (CPRE).' },
          { id: 'cir_vb_3', topic: 'Colecistite e Colangite', q: 'O que é a Síndrome de Mirizzi?', a: 'Cálculo impactado no infundíbulo/ducto cístico que comprime extrinsecamente o ducto hepático comum, causando icterícia obstrutiva.', tip: 'Aumenta muito o risco de lesão de via biliar durante a cirurgia.' },
          { id: 'cir_vb_4', topic: 'Colecistite e Colangite', q: 'Quando operar colelitíase assintomática?', a: 'Vesícula em porcelana, cálculo > 2,5–3 cm, pólipo vesicular >= 1 cm ou pacientes com anemia hemolítica/falciforme.', tip: 'Na maioria dos assintomáticos sem fatores de risco, a conduta é expectante.' }
        ]
      },
      {
        slug: 'pancreatite-aguda',
        name: 'Pancreatite Aguda',
        cards: [
          { id: 'cir_pa_1', topic: 'Pancreatite Aguda', q: 'Quais os 2 de 3 critérios de Atlanta para diagnosticar pancreatite aguda?', a: '1) Dor abdominal típica em faixa; 2) Amilase ou lipase >= 3x LSN; 3) Imagem compatível.', tip: 'Lipase é mais específica e permanece elevada por mais tempo que a amilase.' },
          { id: 'cir_pa_2', topic: 'Pancreatite Aguda', q: 'Quando solicitar TC de abdome na pancreatite aguda?', a: 'Após 48–72 horas de evolução se houver piora clínica, dúvida diagnóstica ou suspeita de necrose/complicação.', tip: 'Não peça TC na admissão se o diagnóstico já fechou por clínica + lipase >= 3x.' },
          { id: 'cir_pa_3', topic: 'Pancreatite Aguda', q: 'Quais os 3 pilares do tratamento inicial da pancreatite aguda?', a: 'Hidratação venosa moderada com Ringer Lactato, analgesia eficaz (incluindo opioides) e dieta oral/enteral precoce assim que tolerada.', tip: 'Antibiótico profilático NÃO é indicado — apenas se necrose pancreática infectada.' },
          { id: 'cir_pa_4', topic: 'Pancreatite Aguda', q: 'Na pancreatite aguda biliar leve, quando fazer a colecistectomia?', a: 'Na mesma internação, assim que o quadro clínico e laboratorial resolver.', tip: 'Evita recorrência grave nas semanas seguintes.' }
        ]
      },
      {
        slug: 'hernias-queimaduras',
        name: 'Hérnias de Parede Abdominal',
        cards: [
          { id: 'cir_he_1', topic: 'Hérnias', q: 'Como diferenciar hérnia inguinal indireta de direta pelos vasos epigástricos inferiores?', a: 'Indireta: lateral aos vasos epigástricos (anel inguinal profundo). Direta: medial aos vasos (triângulo de Hesselbach).', tip: 'Indireta é a mais comum em ambos os sexos e na infância.' },
          { id: 'cir_he_2', topic: 'Hérnias', q: 'Qual hérnia da região inguinofemoral tem maior risco de encarceramento e estrangulamento?', a: 'Hérnia femoral (abaixo do ligamento inguinal, mais comum em mulheres).', tip: 'Por isso, hérnia femoral sempre tem indicação cirúrgica.' },
          { id: 'cir_he_3', topic: 'Hérnias', q: 'Qual a diferença prática entre hérnia encarcerada e estrangulada?', a: 'Encarcerada: irredutível, mas sem isquemia. Estrangulada: há comprometimento vascular/isquemia (dor intensa, hiperemia, febre, leucocitose) e exige cirurgia imediata.', tip: 'Nunca tente redução manual (taxis) se houver sinais de estrangulamento.' },
          { id: 'cir_he_4', topic: 'Hérnias', q: 'Qual a técnica cirúrgica padrão sem tensão para hérnia inguinal unilateral primária?', a: 'Técnica de Lichtenstein (colocação de tela de polipropileno por via anterior).', tip: 'Em hérnias bilaterais ou recidivadas após via anterior, prefere-se videolaparoscopia (TEP ou TAPP).' }
        ]
      }
    ]
  },
  {
    slug: 'dermatologia',
    name: 'Dermatologia',
    materias: [
      {
        slug: 'hanseniase',
        name: 'Hanseníase',
        cards: [
          { id: 'd_han_1', topic: 'Hanseníase', q: 'Como classificar hanseníase paucibacilar (PB) vs multibacilar (MB)?', a: 'PB: até 5 lesões de pele e baciloscopia negativa. MB: > 5 lesões ou baciloscopia positiva.', tip: 'A perda de sensibilidade segue a ordem: térmica -> dolorosa -> tátil.' },
          { id: 'd_han_2', topic: 'Hanseníase', q: 'Qual o esquema atual PQT-U do Ministério da Saúde para PB e MB?', a: 'Rifampicina + Dapsona + Clofazimina: 6 doses em até 9 meses (PB) e 12 doses em até 18 meses (MB).', tip: 'Dose mensal supervisionada + doses diárias autoadministradas.' },
          { id: 'd_han_3', topic: 'Hanseníase', q: 'Como diferenciar reação hansênica tipo 1 (reversa) da tipo 2 (eritema nodoso)?', a: 'Tipo 1: piora das lesões pré-existentes + neurite (tratar com prednisona). Tipo 2: nódulos eritematosos dolorosos novos + febre/sintomas sistêmicos (tratar com talidomida — contraindicada em mulheres em idade fértil!).', tip: 'Nunca suspenda a PQT durante a reação hansênica.' },
          { id: 'd_han_4', topic: 'Hanseníase', q: 'Qual a conduta com os contatos intradomiciliares de um caso de hanseníase?', a: 'Exame dermatoneurológico + vacina BCG (1 dose se sem cicatriz ou com 1 cicatriz; nenhuma se já tem 2 cicatrizes).', tip: 'Cicatriz de BCG confere proteção parcial contra formas multibacilares.' }
        ]
      },
      {
        slug: 'cancer-de-pele',
        name: 'Melanoma e Câncer de Pele',
        cards: [
          { id: 'd_ca_1', topic: 'Câncer de Pele', q: 'Qual o fator prognóstico isolado mais importante no melanoma localizado?', a: 'Espessura de Breslow (profundidade tumoral em milímetros).', tip: 'Biópsia de lesão suspeita de melanoma deve ser excisional (margem de 1–2 mm), nunca por shaving.' },
          { id: 'd_ca_2', topic: 'Câncer de Pele', q: 'Qual o tipo de câncer de pele mais comum e seu aspecto clássico?', a: 'Carcinoma basocelular (CBC): pápula perlácea com telangiectasias e bordas peroladas em área fotoexposta.', tip: 'CBC tem crescimento local destrutivo e raríssimas metástases.' },
          { id: 'd_ca_3', topic: 'Câncer de Pele', q: 'Qual a principal lesão precursora do carcinoma espinocelular (CEC)?', a: 'Queratose actínica (além de cicatrizes crônicas/queimaduras — úlcera de Marjolin).', tip: 'CEC acomete muito o lábio inferior e tem maior risco de metástase que o CBC.' },
          { id: 'd_ca_4', topic: 'Câncer de Pele', q: 'Qual subtipo de melanoma é mais comum no geral e qual predomina em negros/asiáticos?', a: 'Geral: extensivo superficial. Negros/asiáticos: lentiginoso acral (palmas, plantas e unhas).', tip: 'Regra ABCDE: Assimetria, Bordas irregulares, Cor variada, Diâmetro > 6 mm, Evolução.' }
        ]
      },
      {
        slug: 'farmacodermias',
        name: 'Farmacodermias Graves',
        cards: [
          { id: 'd_far_1', topic: 'Farmacodermias', q: 'Como diferenciar SSJ de NET pelo percentual de descolamento epidérmico?', a: 'SSJ: < 10%; sobreposição SSJ/NET: 10% a 30%; NET: > 30% da superfície corporal.', tip: 'Acometimento de mucosas + sinal de Nikolsky positivo exigem suspensão imediata da droga.' },
          { id: 'd_far_2', topic: 'Farmacodermias', q: 'Quais os achados clássicos da síndrome DRESS?', a: 'Exantema difuso + febre + eosinofilia + linfadenopatia + lesão visceral (hepatite/nefrite) 2–8 semanas após iniciar a droga.', tip: 'Principais culpados: anticonvulsivantes aromáticos (carbamazepina/fenitoína) e alopurinol.' },
          { id: 'd_far_3', topic: 'Farmacodermias', q: 'Qual a conduta prioritária na NET (Necrólise Epidérmica Tóxica)?', a: 'Suspender imediatamente o fármaco suspeito e internar em unidade de queimados/UTI para suporte hidroeletrolítico, curativos e prevenção de sepse.', tip: 'Sepse é a principal causa de óbito na NET.' },
          { id: 'd_far_4', topic: 'Farmacodermias', q: 'Qual a medicação imediata e a via correta na anafilaxia?', a: 'Adrenalina intramuscular no músculo vasto lateral da coxa (0,01 mg/kg, máx 0,5 mg no adulto).', tip: 'Anti-histamínicos e corticoides nunca substituem a adrenalina IM.' }
        ]
      },
      {
        slug: 'psoriase-bolhosas',
        name: 'Psoríase e Doenças Bolhosas',
        cards: [
          { id: 'd_pb_1', topic: 'Psoríase e Bolhosas', q: 'Quais os sinais da curetagem metódica de Brocq na psoríase?', a: 'Sinal da vela (descamação estratificada) e sinal de Auspitz (orvalho sangrante ao retirar a última película).', tip: 'Fenômeno de Koebner: surgimento de lesões em áreas de trauma.' },
          { id: 'd_pb_2', topic: 'Psoríase e Bolhosas', q: 'Como diferenciar pênfigo vulgar de penfigoide bolhoso?', a: 'Pênfigo vulgar: bolhas flácidas intraepidérmicas, acomete mucosas e Nikolsky positivo. Penfigoide: bolhas tensas subepidérmicas em idosos, poupa mucosas, Nikolsky negativo.', tip: 'Na imunofluorescência direta: penfigoide mostra depósito linear de IgG e C3 na membrana basal.' },
          { id: 'd_pb_3', topic: 'Psoríase e Bolhosas', q: 'Qual doença bolhosa tem depósitos granulares de IgA nas papilas dérmicas e associa-se à doença celíaca?', a: 'Dermatite herpetiforme (lesões intensamente pruriginosas em cotovelos, joelhos e nádegas).', tip: 'Tratamento: dieta sem glúten + dapsona.' },
          { id: 'd_pb_4', topic: 'Psoríase e Bolhosas', q: 'Qual o tratamento de 1ª linha da psoríase em placas leve/localizada?', a: 'Corticoides tópicos + análogos da vitamina D (calcipotriol) + emolientes.', tip: 'Nunca use corticoide sistêmico na psoríase pelo risco de rebote grave (psoríase pustulosa).' }
        ]
      }
    ]
  },
  {
    slug: 'endocrinologia',
    name: 'Endocrinologia',
    materias: [
      {
        slug: 'diabetes-mellitus',
        name: 'Diabetes Mellitus',
        cards: [
          { id: 'e_dm_1', topic: 'Diabetes Mellitus', q: 'Quais os critérios laboratoriais para diagnosticar Diabetes Mellitus?', a: 'Jejum >= 126 mg/dL, HbA1c >= 6,5%, TOTG 2h >= 200 mg/dL (2 exames alterados) ou glicemia ao acaso >= 200 mg/dL com sintomas.', tip: 'Pré-diabetes: jejum 100–125, TOTG 140–199 ou HbA1c 5,7–6,4%.' },
          { id: 'e_dm_2', topic: 'Diabetes Mellitus', q: 'Quais classes de antidiabéticos reduzem mortalidade cardiovascular e progressão de DRC?', a: 'Inibidores de SGLT2 (empagliflozina/dapagliflozina) e agonistas de GLP-1 (semaglutida/liraglutida).', tip: 'Em paciente com IC ou DRC albuminúrica, iSGLT2 entra independente da HbA1c.' },
          { id: 'e_dm_3', topic: 'Diabetes Mellitus', q: 'Quando iniciar insulina já no diagnóstico do DM2?', a: 'Sinais de insulinopenia/catabolismo (perda de peso, cetonúria) ou hiperglicemia muito grave (glicemia >= 300 mg/dL ou HbA1c >= 10%).', tip: 'Metformina segue como 1ª escolha na maioria dos casos sem contraindicação (evitar se TFG < 30).' },
          { id: 'e_dm_4', topic: 'Diabetes Mellitus', q: 'Como rastrear nefropatia e retinopatia no DM2 vs DM1?', a: 'DM2: já no diagnóstico (anualmente). DM1: após 5 anos do diagnóstico (anualmente).', tip: 'Rastreamento renal: relação albumina/creatinina em amostra isolada de urina + TFG.' }
        ]
      },
      {
        slug: 'cetoacidose-diabetica',
        name: 'Cetoacidose Diabética (CAD)',
        cards: [
          { id: 'e_cad_1', topic: 'CAD', q: 'Qual a tríade diagnóstica da cetoacidose diabética?', a: 'Hiperglicemia (> 200–250 mg/dL), cetonemia/cetonúria e acidose metabólica com ânion-gap aumentado (pH < 7,3 / HCO3 < 15–18).', tip: 'iSGLT2 pode causar CAD euglicêmica (glicemia < 200–250 mg/dL).' },
          { id: 'e_cad_2', topic: 'CAD', q: 'Qual o 1º passo imediato no tratamento da CAD?', a: 'Hidratação venosa vigorosa com SF 0,9% (15–20 mL/kg ou 1–1,5 L na 1ª hora).', tip: 'Sempre procure o fator precipitante (infecção ou má adesão à insulina).' },
          { id: 'e_cad_3', topic: 'CAD', q: 'Quando NÃO iniciar insulina antes de repor potássio na CAD?', a: 'Quando o potássio sérico inicial for < 3,3 mEq/L (risco de hipocalemia fatal/arritmia).', tip: 'Se K+ entre 3,3 e 5,2: iniciar insulina + repor K+ no soro. Se > 5,2: só insulina e monitorar.' },
          { id: 'e_cad_4', topic: 'CAD', q: 'Quais os critérios de resolução da CAD para suspender a insulina EV?', a: 'Glicemia < 200 mg/dL + pelo menos 2: pH > 7,30, HCO3 >= 15–18 mEq/L e ânion-gap normalizado (<= 12).', tip: 'Aplique insulina SC 1–2 horas ANTES de desligar a bomba de insulina EV.' }
        ]
      },
      {
        slug: 'tireoide',
        name: 'Tireoide (Hipo, Hiper e Nódulos)',
        cards: [
          { id: 'e_tir_1', topic: 'Tireoide', q: 'Como diferenciar hipotireoidismo primário, subclínico e central?', a: 'Primário: TSH alto + T4L baixo. Subclínico: TSH alto + T4L normal. Central: TSH baixo/normal + T4L baixo.', tip: 'No idoso ou cardiopata, inicie levotiroxina em dose baixa (12,5–25 mcg/dia).' },
          { id: 'e_tir_2', topic: 'Tireoide', q: 'Como diferenciar Doença de Graves de tireoidite subaguda na cintilografia?', a: 'Graves: captação aumentada difusa (hipercaptação). Tireoidite: captação muito baixa (hipocaptação).', tip: 'TRAb positivo confirma Graves; tireoidite de Quervain tem dor cervical e VHS alto.' },
          { id: 'e_tir_3', topic: 'Tireoide', q: 'Por que na crise tireotóxica o PTU vem ANTES do iodo?', a: 'Para bloquear a síntese hormonal antes de dar substrato (iodo), evitando o efeito Jod-Basedow.', tip: 'Esquema: propranolol + PTU + iodo (1h depois) + corticoide.' },
          { id: 'e_tir_4', topic: 'Tireoide', q: 'Qual o próximo passo diante de nódulo tireoidiano com TSH suprimido?', a: 'Solicitar cintilografia de tireoide antes da PAAF (nódulo hipercaptante/quente raramente é maligno).', tip: 'Com TSH normal ou alto: USG de tireoide (TI-RADS) e PAAF conforme tamanho e suspeita.' }
        ]
      },
      {
        slug: 'adrenal',
        name: 'Adrenal (Addison, Cushing e Feo)',
        cards: [
          { id: 'e_adr_1', topic: 'Adrenal', q: 'Qual a clínica e o tratamento imediato da crise adrenal primária (Addison)?', a: 'Choque refratário + hiponatremia + hipercalemia (+ hiperpigmentação prévia). Conduta: SF 0,9% + hidrocortisona 100 mg EV.', tip: 'Insuficiência adrenal secundária (por corticoide) NÃO cursa com hipercalemia nem hiperpigmentação.' },
          { id: 'e_adr_2', topic: 'Adrenal', q: 'Quais os 3 exames de triagem inicial da Síndrome de Cushing?', a: 'Cortisol livre urinário 24h, cortisol salivar à meia-noite ou teste de supressão com 1 mg de dexametasona overnight.', tip: 'Confirmado o hipercortisolismo, dose o ACTH para diferenciar dependente de independente.' },
          { id: 'e_adr_3', topic: 'Adrenal', q: 'Qual a regra de ouro do preparo pré-operatório no feocromocitoma?', a: 'Iniciar alfabloqueador (ex.: prazosina/doxazosina) SEMPRE antes do betabloqueador.', tip: 'Betabloqueio isolado provoca vasoconstrição alfa sem oposição e crise hipertensiva grave.' },
          { id: 'e_adr_4', topic: 'Adrenal', q: 'Quais os 2 exames de escolha para triagem de hiperaldosteronismo primário?', a: 'Relação aldosterona/atividade de renina plasmática (aldosterona alta + renina suprimida).', tip: 'Suspeitar em HAS resistente ou HAS + hipocalemia espontânea.' }
        ]
      }
    ]
  },
  {
    slug: 'gastroenterologia',
    name: 'Gastroenterologia',
    materias: [
      {
        slug: 'drge-ulcera',
        name: 'DRGE e Úlcera Péptica',
        cards: [
          { id: 'g_dr_1', topic: 'DRGE e Úlcera', q: 'Quando a EDA é obrigatória na suspeita de DRGE?', a: 'Presença de sinais de alarme (disfagia, perda de peso, anemia, hematêmese, vômitos) ou refratariedade ao IBP.', tip: 'Sem sinais de alarme em jovem, faça teste terapêutico com IBP por 4–8 semanas.' },
          { id: 'g_dr_2', topic: 'DRGE e Úlcera', q: 'Qual o esquema de 1ª linha para erradicar H. pylori no Brasil?', a: 'IBP + amoxicilina + claritromicina por 14 dias.', tip: 'Linfoma MALT gástrico de baixo grau pode regredir apenas com a erradicação do H. pylori.' },
          { id: 'g_dr_3', topic: 'DRGE e Úlcera', q: 'Qual a conduta no esôfago de Barrett sem displasia?', a: 'IBP contínuo + vigilância endoscópica com biópsias a cada 3 a 5 anos.', tip: 'Barrett é metaplasia intestinal (epitélio colunar com células caliciformes) no esôfago distal.' },
          { id: 'g_dr_4', topic: 'DRGE e Úlcera', q: 'Qual a diferença clínica clássica entre úlcera gástrica e duodenal quanto à alimentação?', a: 'Duodenal: dor melhora ao comer e piora 2–3h depois/à noite. Gástrica: dor piora com a alimentação.', tip: 'Úlcera gástrica sempre precisa ser biopsiada para excluir adenocarcinoma.' }
        ]
      },
      {
        slug: 'hda',
        name: 'Hemorragia Digestiva Alta (HDA)',
        cards: [
          { id: 'g_hda_1', topic: 'HDA', q: 'Quais as 3 medidas medicamentosas imediatas na HDA varicosa?', a: '1) Vasoconstritor esplâncnico (terlipressina ou octreotide); 2) Antibiótico profilático (ceftriaxona); 3) IBP + reposição restritiva (Hb alvo 7–8 g/dL) antes da EDA em até 12h.', tip: 'Transfundir em excesso aumenta a pressão portal e piora o ressangramento.' },
          { id: 'g_hda_2', topic: 'HDA', q: 'Na úlcera sangrante, quais graus de Forrest exigem terapia endoscópica?', a: 'Forrest Ia (jato), Ib (babando), IIa (vaso visível) e IIb (coágulo aderido).', tip: 'IIc (hematina) e III (base limpa) NÃO precisam de terapia endoscópica.' },
          { id: 'g_hda_3', topic: 'HDA', q: 'Qual o tratamento endoscópico de escolha para varizes de esôfago vs fundo gástrico?', a: 'Esôfago: ligadura elástica. Fundo gástrico: injeção de cianoacrilato.', tip: 'Na HDA varicosa refratária: balão de Sengstaken-Blakemore (ponte) e TIPS.' },
          { id: 'g_hda_4', topic: 'HDA', q: 'O que caracteriza a Síndrome de Mallory-Weiss?', a: 'Hematêmese após episódios repetidos de vômitos vigorosos (laceração longitudinal da mucosa da junção esofagogástrica).', tip: 'Na maioria das vezes o sangramento cessa espontaneamente.' }
        ]
      },
      {
        slug: 'dii-celiaca',
        name: 'Doenças Inflamatórias Intestinais e Celíaca',
        cards: [
          { id: 'g_di_1', topic: 'DII e Celíaca', q: 'Como diferenciar Doença de Crohn de Retocolite Ulcerativa (RCU)?', a: 'Crohn: boca ao ânus, salteada, transmural, fístulas/estenoses e granuloma não caseoso. RCU: contínua a partir do reto, restrita à mucosa/submucosa.', tip: 'Tabagismo piora Crohn, mas tem efeito protetor na RCU.' },
          { id: 'g_di_2', topic: 'DII e Celíaca', q: 'Qual marcador sorológico associa-se mais a RCU vs Crohn?', a: 'RCU: p-ANCA positivo. Crohn: ASCA positivo.', tip: 'Na RCU, a principal manifestação hepatobiliar associada é a colangite esclerosante primária.' },
          { id: 'g_di_3', topic: 'DII e Celíaca', q: 'Qual o exame de triagem inicial para doença celíaca (com dieta contendo glúten)?', a: 'Anti-transglutaminase tecidual IgA (anti-tTG IgA) + dosagem de IgA total.', tip: 'Se houver deficiência de IgA, solicite anti-tTG IgG ou anti-gliadina deaminada IgG.' },
          { id: 'g_di_4', topic: 'DII e Celíaca', q: 'Qual o tratamento de 1ª linha para colite pseudomembranosa (C. difficile)?', a: 'Vancomicina via oral (ou fidaxomicina) + suspender o antibiótico desencadeante.', tip: 'Metronidazol VO hoje fica apenas como alternativa se vancomicina indisponível em caso leve.' }
        ]
      },
      {
        slug: 'colon-diverticulite',
        name: 'Câncer Colorretal e Diverticulite',
        cards: [
          { id: 'g_co_1', topic: 'Cólon e Diverticulite', q: 'Como difere o quadro clínico do câncer de cólon direito vs esquerdo?', a: 'Direito: anemia ferropriva silenciosa e massa palpável. Esquerdo: alteração do hábito intestinal, fezes em fita, hematoquezia e obstrução.', tip: 'Rastreamento inicia aos 45–50 anos (sangue oculto anual ou colonoscopia a cada 10 anos).' },
          { id: 'g_co_2', topic: 'Cólon e Diverticulite', q: 'Qual o exame padrão-ouro na diverticulite aguda e quando NÃO fazer colonoscopia?', a: 'TC de abdome com contraste. Colonoscopia é contraindicada na fase aguda pelo risco de perfuração (fazer após 6–8 semanas).', tip: 'Abscesso >= 4 cm (Hinchey II): drenagem percutânea guiada + ATB.' },
          { id: 'g_co_3', topic: 'Cólon e Diverticulite', q: 'Qual a conduta na diverticulite com peritonite purulenta ou fecal (Hinchey III/IV)?', a: 'Cirurgia de urgência (ressecção do sigmoide — ex.: cirurgia de Hartmann).', tip: 'Diverticulite não complicada em imunocompetente: tratamento ambulatorial.' },
          { id: 'g_co_4', topic: 'Cólon e Diverticulite', q: 'Qual a pista clínica clássica da isquemia mesentérica aguda?', a: 'Dor abdominal intensa súbita desproporcional ao exame físico (abdome inocente no início), tipicamente em idoso com FA.', tip: 'Exame diagnóstico: angiotomografia abdominal.' }
        ]
      }
    ]
  },
  {
    slug: 'ginecologia',
    name: 'Ginecologia',
    materias: [
      {
        slug: 'colo-uterino',
        name: 'Câncer de Colo Uterino',
        cards: [
          { id: 'gi_co_1', topic: 'Colo Uterino', q: 'Qual a faixa etária e periodicidade do rastreamento pelo MS?', a: 'Mulheres de 25 a 64 anos que já tiveram atividade sexual; a cada 3 anos após 2 exames anuais negativos.', tip: 'Gestantes seguem o mesmo rastreamento fora da gravidez.' },
          { id: 'gi_co_2', topic: 'Colo Uterino', q: 'Qual a conduta diante de HSIL ou ASC-H na citologia?', a: 'Encaminhar imediatamente para colposcopia (com biópsia se achados anormais).', tip: 'AGC (atipias glandulares) também vai direto para colposcopia + avaliação de canal/endométrio.' },
          { id: 'gi_co_3', topic: 'Colo Uterino', q: 'Qual a conduta diante de ASC-US conforme a idade?', a: '< 25 anos: repetir em 3 anos; 25–29 anos: repetir em 12 meses; >= 30 anos: repetir em 6 meses.', tip: 'Se o exame repetido vier alterado novamente: encaminhar para colposcopia.' },
          { id: 'gi_co_4', topic: 'Colo Uterino', q: 'Qual a conduta para LSIL (lesão de baixo grau) em mulher >= 25 anos?', a: 'Repetir citologia em 6 meses (se persistir, colposcopia).', tip: 'Em < 25 anos com LSIL, repetir em 3 anos pela alta taxa de regressão espontânea.' }
        ]
      },
      {
        slug: 'cancer-de-mama',
        name: 'Câncer de Mama',
        cards: [
          { id: 'gi_ma_1', topic: 'Câncer de Mama', q: 'Qual a recomendação do Ministério da Saúde para mamografia de rastreamento?', a: 'Mulheres de 50 a 69 anos, a cada 2 anos (bienal).', tip: 'A SBM/FEBRASGO recomendam anual a partir dos 40 anos — atenção ao enunciado (MS vs sociedades).' },
          { id: 'gi_ma_2', topic: 'Câncer de Mama', q: 'Qual a conduta para BI-RADS 0, 3, 4 e 5 na mamografia?', a: '0: complementar exame (USG/incidências); 3: repetir em 6 meses; 4 e 5: biópsia (core biopsy).', tip: 'BI-RADS 1 e 2 seguem rotina de rastreamento.' },
          { id: 'gi_ma_3', topic: 'Câncer de Mama', q: 'Quais características da descarga papilar indicam suspeita de malignidade?', a: 'Unilateral, uniductal, espontânea e sanguinolenta ou em "água de rocha".', tip: 'A causa mais comum de descarga sanguinolenta, porém, ainda é benigna: papiloma intraductal.' },
          { id: 'gi_ma_4', topic: 'Câncer de Mama', q: 'Quando o carcinoma ductal invasivo tem indicação de trastuzumabe?', a: 'Quando há superexpressão de HER-2 (3+ na imuno-histoquímica ou FISH positivo).', tip: 'Receptor hormonal positivo (RE/RP+) indica hormonioterapia (tamoxifeno ou inibidor de aromatase).' }
        ]
      },
      {
        slug: 'corrimentos-dip',
        name: 'Corrimentos Vaginais e DIP',
        cards: [
          { id: 'gi_di_1', topic: 'Corrimentos e DIP', q: 'Quais os 4 critérios de Amsel na vaginose bacteriana (precisa de 3)?', a: 'Corrimento branco-acinzentado homogêneo, pH > 4,5, teste das aminas positivo (odor de peixe) e clue cells.', tip: 'Tratamento: metronidazol VO 500 mg 12/12h por 7 dias (não tratar parceiro).' },
          { id: 'gi_di_2', topic: 'Corrimentos e DIP', q: 'Como diferenciar candidíase de tricomoníase no exame especular e pH?', a: 'Candidíase: corrimento branco em nata, prurido intenso, pH < 4,5. Tricomoníase: amarelo-esverdeado bolhoso, colo em framboesa, pH > 4,5.', tip: 'Na tricomoníase, tratar obrigatoriamente o parceiro (é IST!).' },
          { id: 'gi_di_3', topic: 'Corrimentos e DIP', q: 'Qual o esquema ambulatorial padrão da DIP pelo Ministério da Saúde?', a: 'Ceftriaxona 500 mg IM dose única + doxiciclina 100 mg 12/12h + metronidazol 500 mg 12/12h por 14 dias.', tip: 'Tratar também as parcerias sexuais.' },
          { id: 'gi_di_4', topic: 'Corrimentos e DIP', q: 'Quais os principais critérios de internação na DIP?', a: 'Gestação, abscesso tubo-ovariano, náuseas/vômitos ou febre alta, emergência cirúrgica não excluída ou falha em 72h.', tip: 'Síndrome de Fitz-Hugh-Curtis: peri-hepatite em "cordas de violino" associada à DIP.' }
        ]
      },
      {
        slug: 'sua-endometriose',
        name: 'SUA e Endometriose',
        cards: [
          { id: 'gi_su_1', topic: 'SUA e Endometriose', q: 'O que significa PALM-COEIN no sangramento uterino anormal?', a: 'Estruturais: Pólipo, Adenomiose, Leiomioma, Malignidade. Não estruturais: Coagulopatia, Ovulatória, Endometrial, Iatrogênica, Não classificada.', tip: 'Na pós-menopausa sem TRH, endométrio > 4–5 mm na USG exige histeroscopia com biópsia.' },
          { id: 'gi_su_2', topic: 'SUA e Endometriose', q: 'Qual o tipo de mioma que mais causa sangramento uterino anormal e infertilidade?', a: 'Mioma submucoso (abaula a cavidade endometrial).', tip: 'Subseroso costuma dar sintomas compressivos (bexiga/reto) e menos sangramento.' },
          { id: 'gi_su_3', topic: 'SUA e Endometriose', q: 'Qual a tríade clínica sugestiva de endometriose e o tratamento clínico inicial?', a: 'Dismenorreia progressiva + dispareunia de profundidade + infertilidade. Tratamento inicial: ACO combinado contínuo ou progestagênio.', tip: 'USG transvaginal com preparo intestinal ou RNM fazem excelente mapeamento sem precisar operar só para diagnosticar.' },
          { id: 'gi_su_4', topic: 'SUA e Endometriose', q: 'Qual o achado típico da adenomiose na RNM/USG?', a: 'Útero globalmente aumentado, assimétrico, heterogêneo e espessamento da zona juncional (> 12 mm na RNM).', tip: 'Causa sangramento volumoso + dismenorreia em multíparas de 40–50 anos.' }
        ]
      },
      {
        slug: 'sop-contracepcao',
        name: 'SOP, Climatério e Contracepção',
        cards: [
          { id: 'gi_so_1', topic: 'SOP e Contracepção', q: 'Quais os 3 critérios de Rotterdam para SOP (precisa de 2)?', a: '1) Oligo/anovulação; 2) Hiperandrogenismo clínico ou laboratorial; 3) Ovários policísticos à USG (excluindo outras causas).', tip: '1ª medida sempre: perda de peso e atividade física.' },
          { id: 'gi_so_2', topic: 'SOP e Contracepção', q: 'Na investigação de amenorreia secundária, qual o 1º exame obrigatório?', a: 'Beta-hCG (descartar gravidez), seguido de TSH e prolactina.', tip: 'Com esses normais, faz-se teste da progesterona para avaliar anovulação.' },
          { id: 'gi_so_3', topic: 'SOP e Contracepção', q: 'Quando usar estrogênio isolado vs combinado com progestagênio na TRH?', a: 'Histerectomizada: estrogênio isolado. Com útero: estrogênio + progestagênio (proteção endometrial).', tip: 'Contraindicações absolutas: CA de mama/endométrio, TEV prévio, sangramento inexplicado, hepatopatia grave.' },
          { id: 'gi_so_4', topic: 'SOP e Contracepção', q: 'Qual método contraceptivo é categoria 4 na mulher com enxaqueca com aura?', a: 'Anticoncepcional hormonal combinado (estrogênio + progestagênio), pelo risco de AVC.', tip: 'Alternativas seguras: DIU de cobre, DIU hormonal ou progestagênio isolado.' }
        ]
      }
    ]
  },
  {
    slug: 'hematologia',
    name: 'Hematologia',
    materias: [
      {
        slug: 'anemia-ferropriva',
        name: 'Anemia Ferropriva e Doença Crônica',
        cards: [
          { id: 'h_fe_1', topic: 'Anemia Ferropriva', q: 'Qual o exame mais específico e precoce para diagnosticar deficiência de ferro?', a: 'Ferritina sérica baixa (< 30 ng/mL).', tip: 'Na ferropriva: ferro baixo, ferritina baixa, TIBC alto e saturação de transferrina baixa.' },
          { id: 'h_fe_2', topic: 'Anemia Ferropriva', q: 'Como diferenciar anemia de doença crônica de anemia ferropriva?', a: 'Na doença crônica a ferritina é normal ou ALTA e o TIBC é BAIXO (na ferropriva, ferritina baixa e TIBC alto).', tip: 'Hepcidina aumentada na inflamação aprisiona o ferro nos macrófagos.' },
          { id: 'h_fe_3', topic: 'Anemia Ferropriva', q: 'Qual o 1º sinal laboratorial de resposta ao sulfato ferroso e por quanto tempo manter?', a: 'Aumento de reticulócitos em 5–10 dias. Manter o ferro por 3 a 6 meses após normalizar a Hb (para repor estoques/ferritina).', tip: 'Idoso ou homem adulto com anemia ferropriva: investigar sangramento digestivo (EDA + colonoscopia).' },
          { id: 'h_fe_4', topic: 'Anemia Ferropriva', q: 'Como diferenciar talassemia minor de anemia ferropriva pelo RDW?', a: 'Talassemia minor tem microcitose marcante com RDW NORMAL (e contagem de hemácias alta); ferropriva tem RDW ALTO.', tip: 'Índice de Mentzer (VCM/hemácias) < 13 sugere talassemia.' }
        ]
      },
      {
        slug: 'anemia-megaloblastica',
        name: 'Anemia Megaloblástica',
        cards: [
          { id: 'h_me_1', topic: 'Anemia Megaloblástica', q: 'Quais achados do hemograma/esfregaço fecham suspeita de anemia megaloblástica?', a: 'VCM > 100 fL (macrocitose), neutrófilos hipersegmentados e possível pancitopenia com DHL e BI elevados.', tip: 'DHL e BI sobem por eritropoiese ineficaz na medula.' },
          { id: 'h_me_2', topic: 'Anemia Megaloblástica', q: 'Como diferenciar clinicamente deficiência de vitamina B12 de ácido fólico?', a: 'Deficiência de B12 causa sintomas neurológicos (parestesias, perda de sensibilidade vibratória/ataxia cordonal posterior); folato NÃO.', tip: 'Laboratorialmente: ácido metilmalônico sobe apenas na deficiência de B12 (homocisteína sobe em ambas).' },
          { id: 'h_me_3', topic: 'Anemia Megaloblástica', q: 'Qual o risco de repor apenas ácido fólico em quem tem deficiência de B12?', a: 'Melhora a anemia no hemograma, mas permite a progressão irreversível da lesão neurológica.', tip: 'Sempre avalie B12 antes de tratar macrocitose apenas com folato.' },
          { id: 'h_me_4', topic: 'Anemia Megaloblástica', q: 'Quais são 3 causas clássicas de deficiência de vitamina B12?', a: 'Anemia perniciosa (anti-fator intrínseco), gastrectomia/bariátrica e uso crônico de metformina ou IBP (além de dieta vegana estrita).', tip: 'Reposição inicial na anemia perniciosa é parenteral (B12 IM).' }
        ]
      },
      {
        slug: 'anemia-falciforme',
        name: 'Anemia Falciforme',
        cards: [
          { id: 'h_fa_1', topic: 'Anemia Falciforme', q: 'Como diagnosticar e tratar a Síndrome Torácica Aguda (STA)?', a: 'Novo infiltrado pulmonar + febre/dor torácica/hipoxemia. Conduta: O2, hidratação cuidadosa, analgesia, ATB (ceftriaxona + macrolídeo) e transfusão.', tip: 'STA é a principal causa de morte em adultos falciformes.' },
          { id: 'h_fa_2', topic: 'Anemia Falciforme', q: 'Como diferenciar sequestro esplênico de crise aplásica na criança falciforme?', a: 'Sequestro: baço aumenta subitamente + queda de Hb + RETICULOCITOSE. Crise aplásica (Parvovírus B19): queda de Hb + RETICULOCITOPENIA.', tip: 'Sequestro esplênico ocorre principalmente em menores de 5 anos.' },
          { id: 'h_fa_3', topic: 'Anemia Falciforme', q: 'Qual o exame para rastrear risco de AVC em crianças falciformes?', a: 'Doppler transcraniano anual a partir dos 2 anos de idade.', tip: 'Velocidade >= 200 cm/s indica regime de transfusão crônica.' },
          { id: 'h_fa_4', topic: 'Anemia Falciforme', q: 'Qual medicamento reduz crises álgicas e STA por aumentar a HbF?', a: 'Hidroxiureia.', tip: 'Profilaxia com penicilina V oral é feita desde os 2–3 meses até pelo menos 5 anos de idade.' }
        ]
      },
      {
        slug: 'purpuras-onco',
        name: 'PTI, PTT, Leucemias e Mieloma',
        cards: [
          { id: 'h_po_1', topic: 'PTI e PTT', q: 'Qual a pêntade da PTT e o que é PROIBIDO fazer?', a: 'Plaquetopenia + anemia hemolítica microangiopática (esquizócitos) + febre + déficit neurológico + lesão renal. PROIBIDO transfundir plaquetas de rotina; tratamento é plasmaférese.', tip: 'Fisiopatologia da PTT: deficiência de ADAMTS13.' },
          { id: 'h_po_2', topic: 'PTI e PTT', q: 'Qual o tratamento de 1ª linha da PTI aguda com sangramento ou plaquetas < 30.000?', a: 'Corticoide sistêmico (prednisona/dexametasona); se sangramento grave, associar imunoglobulina EV.', tip: 'PTI é diagnóstico de exclusão com medula normal/megacariócitos aumentados.' },
          { id: 'h_po_3', topic: 'Leucemias e Mieloma', q: 'Qual o achado patognomônico da LMA e qual subtipo usa ATRA?', a: 'Bastonetes de Auer. A LMA promielocítica (M3, t(15;17)) trata-se com ATRA e tem alto risco de CIVD.', tip: 'Na LLC o achado clássico no esfregaço são as manchas/sombras de Gumprecht.' },
          { id: 'h_po_4', topic: 'Leucemias e Mieloma', q: 'O que significa o mnemônico CRAB no Mieloma Múltiplo?', a: 'HiperCalcemia, insuficiência Renal, Anemia e lesões ósseas (Bone) em "saca-bocado".', tip: 'Confirmado por >= 10% de plasmócitos clonais na medula + proteína M.' }
        ]
      }
    ]
  },
  {
    slug: 'hepatologia',
    name: 'Hepatologia',
    materias: [
      {
        slug: 'hepatite-b',
        name: 'Hepatite B',
        cards: [
          { id: 'hp_b_1', topic: 'Hepatite B', q: 'O que significa HBsAg negativo, anti-HBc IgG positivo e anti-HBs positivo?', a: 'Infecção prévia curada com imunidade adquirida.', tip: 'Apenas anti-HBs positivo isolado = vacinação.' },
          { id: 'hp_b_2', topic: 'Hepatite B', q: 'Como reconhecer a janela imunológica da hepatite B aguda?', a: 'HBsAg negativo e anti-HBs negativo, porém anti-HBc IgM POSITIVO.', tip: 'Por isso nunca deixe de pedir anti-HBc IgM na hepatite aguda.' },
          { id: 'hp_b_3', topic: 'Hepatite B', q: 'O que indica HBeAg positivo na hepatite B crônica?', a: 'Alta replicação viral e maior infectividade.', tip: 'Mutante pré-core: HBeAg negativo, porém HBV-DNA alto e transaminases elevadas.' },
          { id: 'hp_b_4', topic: 'Hepatite B', q: 'Qual a profilaxia obrigatória para RN de mãe HBsAg positiva?', a: 'Vacina contra Hepatite B + Imunoglobulina humana anti-HBV (HBIG) nas primeiras 12 horas de vida (em músculos diferentes).', tip: 'O aleitamento materno NÃO é contraindicado após a profilaxia.' }
        ]
      },
      {
        slug: 'hepatite-c',
        name: 'Hepatite C',
        cards: [
          { id: 'hp_c_1', topic: 'Hepatite C', q: 'Qual exame confirma infecção ativa pelo HCV após anti-HCV reagente?', a: 'HCV-RNA (carga viral).', tip: 'Anti-HCV positivo com HCV-RNA indetectável indica cura prévia ou falso-positivo.' },
          { id: 'hp_c_2', topic: 'Hepatite C', q: 'Qual o tratamento atual padrão da hepatite C no SUS?', a: 'Antivirais de ação direta (DAAs) pangenotípicos (ex.: sofosbuvir + velpatasvir) por 12 semanas.', tip: 'Taxa de cura virológica (RVS) > 95%.' },
          { id: 'hp_c_3', topic: 'Hepatite C', q: 'Qual manifestação extra-hepática clássica associa-se à hepatite C?', a: 'Crioglobulinemia mista essencial (púrpura palpável, artralgia, glomerulonefrite membranoproliferativa).', tip: 'Também associada a porfiria cutânea tarda e líquen plano.' },
          { id: 'hp_c_4', topic: 'Hepatite C', q: 'A hepatite C cronifica em qual percentual aproximado dos adultos?', a: 'Cerca de 70% a 85% (oposto da hepatite B no adulto, que cura em > 90%).', tip: 'Não existe vacina contra a hepatite C.' }
        ]
      },
      {
        slug: 'ascite-pbe',
        name: 'Ascite e PBE',
        cards: [
          { id: 'hp_a_1', topic: 'Ascite e PBE', q: 'O que indica um GASA >= 1,1 g/dL no líquido ascítico?', a: 'Hipertensão portal (ex.: cirrose, IC, síndrome de Budd-Chiari).', tip: 'GASA < 1,1 sugere causa peritoneal sem hipertensão portal (neoplasia, TB peritoneal).' },
          { id: 'hp_a_2', topic: 'Ascite e PBE', q: 'Qual o critério diagnóstico e o tratamento da Peritonite Bacteriana Espontânea (PBE)?', a: 'PMN >= 250 células/mm³ no líquido ascítico. Tratamento: cefotaxima ou ceftriaxona EV por 5 dias + albumina EV (D1: 1,5 g/kg; D3: 1 g/kg).', tip: 'Albumina previne síndrome hepatorrenal e reduz mortalidade.' },
          { id: 'hp_a_3', topic: 'Ascite e PBE', q: 'Quais os diuréticos de escolha na ascite por cirrose e a proporção clássica?', a: 'Espironolactona + furosemida na proporção 100 mg : 40 mg (+ restrição de sódio).', tip: 'Na paracentese de grande volume (> 5 L), repor 6–8 g de albumina por litro retirado.' },
          { id: 'hp_a_4', topic: 'Ascite e PBE', q: 'Quando fazer profilaxia secundária de PBE e com qual antibiótico?', a: 'Sempre após 1º episódio de PBE, continuamente com norfloxacino 400 mg/dia (ou SMX-TMP).', tip: 'Diferenciar PBE de peritonite bacteriana secundária (perfuração): critérios de Runyon (glicose < 50, PTN > 1, DHL alto).' }
        ]
      },
      {
        slug: 'encefalopatia-shr-chc',
        name: 'Encefalopatia, SHR e Cirrose',
        cards: [
          { id: 'hp_e_1', topic: 'Encefalopatia e SHR', q: 'Qual o tratamento de 1ª linha da encefalopatia hepática?', a: 'Identificar e corrigir fator precipitante (infecção, HDA, hipocalemia, constipação) + lactulose (alvo 2–3 evacuações pastosas/dia).', tip: 'Rifaximina é associada na prevenção de novos episódios.' },
          { id: 'hp_e_2', topic: 'Encefalopatia e SHR', q: 'Qual a terapia farmacológica de escolha na Síndrome Hepatorrenal (SHR)?', a: 'Terlipressina + albumina EV (enquanto avalia transplante hepático).', tip: 'Antes de fechar SHR, suspenda diuréticos e faça prova volêmica com albumina por 48h.' },
          { id: 'hp_e_3', topic: 'Encefalopatia e SHR', q: 'Quais os 5 parâmetros do Child-Pugh e os 3 do MELD?', a: 'Child-Pugh: Bilirrubina, Encefalopatia, Ascite, Albumina e INR. MELD: Bilirrubina, INR e Creatinina (+ Na+ no MELD-Na).', tip: 'MELD define a prioridade na fila de transplante hepático.' },
          { id: 'hp_e_4', topic: 'Encefalopatia e SHR', q: 'Como rastrear carcinoma hepatocelular (CHC) no cirrótico?', a: 'USG de abdome a cada 6 meses (com ou sem alfa-fetoproteína).', tip: 'Na TC/RNM dinâmica: realce arterial ("wash-in") e clareamento portal ("wash-out").' }
        ]
      }
    ]
  },
  {
    slug: 'infectologia',
    name: 'Infectologia',
    materias: [
      {
        slug: 'dengue',
        name: 'Dengue',
        cards: [
          { id: 'in_d_1', topic: 'Dengue', q: 'Quais os principais sinais de alarme da dengue (Grupo C)?', a: 'Dor abdominal intensa contínua, vômitos persistentes, sangramento de mucosas, letargia/irritabilidade, hipotensão postural, hepatomegalia > 2 cm, aumento do hematócrito e derrames cavitários.', tip: 'Sinais de alarme costumam surgir na defervescência (queda da febre).' },
          { id: 'in_d_2', topic: 'Dengue', q: 'Qual a hidratação inicial do Grupo C (sinais de alarme) vs Grupo D (choque)?', a: 'Grupo C: internação + SF 0,9% 10 mL/kg na 1ª hora. Grupo D: expansão rápida com SF 0,9% 20 mL/kg em até 20 min.', tip: 'Nunca use AAS ou AINEs na suspeita de dengue.' },
          { id: 'in_d_3', topic: 'Dengue', q: 'Qual a hidratação oral recomendada nos Grupos A e B (adulto)?', a: '60 mL/kg/dia (1/3 com sais de reidratação oral e 2/3 com líquidos caseiros).', tip: 'Grupo B exige hemograma obrigatório (prova do laço positiva, gestante, idoso, comorbidades ou sangramento espontâneo de pele).' },
          { id: 'in_d_4', topic: 'Dengue', q: 'Qual exame confirma dengue até o 5º dia de sintomas vs a partir do 6º dia?', a: 'Até o 5º dia: antígeno NS1 ou RT-PCR. A partir do 6º dia: sorologia IgM (ELISA).', tip: 'Prova do laço positiva no adulto: >= 20 petéquias em quadrado de 2,5 cm (criança >= 10).' }
        ]
      },
      {
        slug: 'tuberculose',
        name: 'Tuberculose',
        cards: [
          { id: 'in_t_1', topic: 'Tuberculose', q: 'Qual o esquema básico para tuberculose pulmonar em adultos no Brasil?', a: 'RIPE (Rifampicina, Isoniazida, Pirazinamida, Etambutol) por 2 meses + RI por 4 meses (total 6 meses).', tip: 'Na TB meníngea ou osteoarticular: manutenção de 10 meses (total 12 meses) + corticoide na meníngea.' },
          { id: 'in_t_2', topic: 'Tuberculose', q: 'Qual o exame inicial preferencial para diagnóstico de TB pulmonar no SUS?', a: 'Teste Rápido Molecular para Tuberculose (TRM-TB / GeneXpert), que já detecta resistência à rifampicina.', tip: 'Para controle de tratamento, usa-se baciloscopia (NÃO TRM-TB, que detecta bacilo morto).' },
          { id: 'in_t_3', topic: 'Tuberculose', q: 'Quais os efeitos adversos clássicos de cada droga do RIPE?', a: 'Rifampicina: urina alaranjada/hepatotoxicidade; Isoniazida: neuropatia periférica (prevenir com piridoxina B6); Pirazinamida: hiperuricemia/gota e hepatotoxicidade; Etambutol: neurite óptica.', tip: 'Em menores de 10 anos, usa-se apenas RIP (sem etambutol).' },
          { id: 'in_t_4', topic: 'Tuberculose', q: 'Qual o esquema preferencial atual para tratamento da Infecção Latente (ILTB)?', a: '3HP (rifapentina + isoniazida 1x/semana por 3 meses) ou isoniazida (6–9 meses) ou rifampicina (4 meses).', tip: 'Antes de tratar ILTB, sempre exclua tuberculose ativa com RX de tórax e clínica.' }
        ]
      },
      {
        slug: 'hiv-tarv',
        name: 'HIV e TARV',
        cards: [
          { id: 'in_h_1', topic: 'HIV e TARV', q: 'Qual o esquema inicial padrão de TARV no SUS para adultos?', a: 'Tenofovir (TDF) + Lamivudina (3TC) + Dolutegravir (DTG).', tip: 'Todos os diagnosticados têm indicação de iniciar TARV independente do CD4.' },
          { id: 'in_h_2', topic: 'HIV e TARV', q: 'Como ajustar a TARV na coinfecção HIV + Tuberculose usando rifampicina?', a: 'Dobrar a dose do dolutegravir (50 mg de 12/12h) durante o uso de rifampicina.', tip: 'Na coinfecção TB-HIV, iniciar tratamento da TB primeiro e a TARV em 2 semanas (ou até 8 semanas se TB meníngea).' },
          { id: 'in_h_3', topic: 'HIV e TARV', q: 'CD4 < 200 com infiltrado intersticial bilateral, hipoxemia e DHL alto: diagnóstico e tratamento?', a: 'Pneumocistose (P. jirovecii). Tratamento: SMX-TMP por 21 dias (+ prednisona se PaO2 < 70 mmHg).', tip: 'Profilaxia primária com SMX-TMP é indicada quando CD4 < 200.' },
          { id: 'in_h_4', topic: 'HIV e TARV', q: 'CD4 < 100 com múltiplas lesões cerebrais com realce em anel: diagnóstico e tratamento?', a: 'Neurotoxoplasmose. Tratamento: sulfadiazina + pirimetamina + ácido folínico por 6 semanas.', tip: 'Na meningite criptocócica (tinta da China positiva): anfotericina B + flucitosina + punções de alívio.' }
        ]
      },
      {
        slug: 'sepse',
        name: 'Sepse e Choque Séptico',
        cards: [
          { id: 'in_s_1', topic: 'Sepse', q: 'Quais os 5 passos do pacote da 1ª hora na sepse/choque séptico?', a: '1) Lactato; 2) Hemoculturas antes do ATB; 3) ATB EV amplo espectro; 4) Cristaloide 30 mL/kg se hipotensão ou lactato >= 4; 5) Noradrenalina se hipotensão refratária.', tip: 'Nunca atrase o antibiótico esperando coleta difícil de cultura.' },
          { id: 'in_s_2', topic: 'Sepse', q: 'Qual o vasopressor de 1ª escolha e a PAM alvo inicial no choque séptico?', a: 'Noradrenalina, visando PAM >= 65 mmHg.', tip: 'Se refratário a doses crescentes de noradrenalina: associar vasopressina e hidrocortisona 200 mg/dia.' },
          { id: 'in_s_3', topic: 'Sepse', q: 'O que define sepse e choque séptico pelos critérios Sepsis-3?', a: 'Sepse: infecção + disfunção orgânica (aumento >= 2 pontos no SOFA). Choque séptico: sepse + vasopressor para PAM >= 65 + lactato > 2 mmol/L apesar de volume.', tip: 'qSOFA (FR >= 22, PAS <= 100, alteração mental) é alerta de gravidade, não critério isolado.' },
          { id: 'in_s_4', topic: 'Sepse', q: 'Qual o melhor marcador dinâmico de melhora da perfusão na reanimação da sepse?', a: 'Queda do lactato sérico (clareamento) e normalização do tempo de enchimento capilar (< 3s).', tip: 'Controle do foco infeccioso (drenagem/desbridamento) deve ser o mais precoce possível.' }
        ]
      },
      {
        slug: 'meningite-sifilis',
        name: 'Meningite Bacteriana e Sífilis',
        cards: [
          { id: 'in_m_1', topic: 'Meningite e Sífilis', q: 'Qual a antibioticoterapia empírica da meningite bacteriana comunitária no adulto?', a: 'Ceftriaxona EV (associar ampicilina se > 50 anos, gestante ou imunossuprimido para cobrir Listeria).', tip: 'Dexametasona deve ser aplicada antes ou junto com a 1ª dose do ATB.' },
          { id: 'in_m_2', topic: 'Meningite e Sífilis', q: 'Qual o antibiótico usado na quimioprofilaxia de contatos próximos de meningococo/Haemophilus?', a: 'Rifampicina VO (ou ciprofloxacino/ceftriaxona em casos selecionados, como gestantes).', tip: 'Líquor bacteriano: neutrófilos altos, glicose baixa (< 40) e proteína alta.' },
          { id: 'in_m_3', topic: 'Meningite e Sífilis', q: 'Qual a dose de penicilina benzatina na sífilis recente (< 1 ano) vs tardia (> 1 ano)?', a: 'Recente: 2,4 milhões UI IM dose única. Tardia ou duração ignorada: 2,4 milhões UI IM/semana por 3 semanas (7,2 milhões).', tip: 'Neurossífilis exige penicilina cristalina EV por 10–14 dias.' },
          { id: 'in_m_4', topic: 'Meningite e Sífilis', q: 'Qual o critério de cura sorológica (resposta adequada) após tratar sífilis?', a: 'Queda de pelo menos 2 diluições no VDRL (ex.: 1:32 para 1:8) em 6 meses (recente) ou 12 meses (tardia).', tip: 'Testes treponêmicos (FTA-Abs/teste rápido) costumam ficar positivos para o resto da vida (cicatriz).' }
        ]
      }
    ]
  },
  {
    slug: 'medicina-preventiva',
    name: 'Medicina Preventiva',
    materias: [
      {
        slug: 'sus-aps',
        name: 'SUS e Atenção Primária (APS)',
        cards: [
          { id: 'pr_s_1', topic: 'SUS e APS', q: 'Quais os 3 princípios doutrinários (éticos) do SUS?', a: 'Universalidade, Integralidade e Equidade.', tip: 'Organizativos: Descentralização, Regionalização, Hierarquização e Participação Social.' },
          { id: 'pr_s_2', topic: 'SUS e APS', q: 'Quais os 4 atributos essenciais da APS segundo Barbara Starfield?', a: 'Acesso de primeiro contato, Longitudinalidade, Integralidade e Coordenação do cuidado.', tip: 'Derivados: orientação familiar, orientação comunitária e competência cultural.' },
          { id: 'pr_s_3', topic: 'SUS e APS', q: 'O que define prevenção quaternária?', a: 'Evitar iatrogenia e intervenções médicas desnecessárias ou excessivas (rastreamentos sem benefício, polifarmácia).', tip: 'Primária evita doença; Secundária detecta cedo; Terciária reabilita.' },
          { id: 'pr_s_4', topic: 'SUS e APS', q: 'Como é composta a representação nos Conselhos e Conferências de Saúde (Lei 8.142/90)?', a: 'Paritária: 50% usuários, 25% trabalhadores da saúde e 25% gestores/prestadores.', tip: 'Conselho é permanente e deliberativo; Conferência ocorre a cada 4 anos.' }
        ]
      },
      {
        slug: 'estudos-epidemiologicos',
        name: 'Estudos Epidemiológicos',
        cards: [
          { id: 'pr_e_1', topic: 'Epidemiologia', q: 'Qual estudo calcula Risco Relativo (RR) e qual calcula Odds Ratio (OR)?', a: 'Coorte e ensaio clínico calculam RR. Caso-controle calcula OR.', tip: 'Estudo transversal (prevalência) calcula Razão de Prevalência.' },
          { id: 'pr_e_2', topic: 'Epidemiologia', q: 'Qual o melhor estudo observacional para doenças RARAS vs exposições RARAS?', a: 'Doenças raras: caso-controle. Exposições raras: coorte.', tip: 'Ensaio clínico randomizado é o padrão-ouro para testar eficácia de intervenções.' },
          { id: 'pr_e_3', topic: 'Epidemiologia', q: 'O que é a falácia ecológica?', a: 'Inferir para um indivíduo uma associação observada apenas em dados populacionais agregados (estudo ecológico).', tip: 'Estudo ecológico gera hipóteses, mas não prova causalidade individual.' },
          { id: 'pr_e_4', topic: 'Epidemiologia', q: 'Como calcular o NNT (Número Necessário para Tratar)?', a: 'NNT = 1 / RRA (onde RRA = incidência no controle - incidência no tratado).', tip: 'Quanto menor o NNT, maior o impacto prático do tratamento.' }
        ]
      },
      {
        slug: 'testes-diagnosticos',
        name: 'Testes Diagnósticos',
        cards: [
          { id: 'pr_t_1', topic: 'Testes Diagnósticos', q: 'Para RASTREAMENTO (descartar doença), prioriza-se sensibilidade ou especificidade?', a: 'Alta sensibilidade ("SNOUT": Sensível Negativo exclui a doença).', tip: 'Para CONFIRMAÇÃO, use alta especificidade ("SPIN": eSpecífico Positivo confirma).' },
          { id: 'pr_t_2', topic: 'Testes Diagnósticos', q: 'O que acontece com o VPP quando a prevalência da doença aumenta?', a: 'O VPP aumenta e o VPN diminui. Sensibilidade e especificidade NÃO mudam com a prevalência.', tip: 'Aplicar teste em população de baixíssima prevalência gera muitos falso-positivos.' },
          { id: 'pr_t_3', topic: 'Testes Diagnósticos', q: 'O que ocorre com sensibilidade e especificidade em testes aplicados em SÉRIE vs PARALELO?', a: 'Em série (precisa dar positivo nos dois): aumenta especificidade. Em paralelo (basta 1 positivo): aumenta sensibilidade.', tip: 'Exemplo em série: triagem sensível seguida de teste confirmatório específico (HIV/sífilis).' },
          { id: 'pr_t_4', topic: 'Testes Diagnósticos', q: 'Na curva ROC, qual ponto representa o teste de melhor acurácia global?', a: 'O ponto mais próximo do canto superior esquerdo (maior sensibilidade e menor taxa de falso-positivos / maior área sob a curva).', tip: 'AUC = 0,5 equivale a jogar moeda (sem poder discriminatório).' }
        ]
      },
      {
        slug: 'indicadores-do-etica',
        name: 'Indicadores, DO e Ética Médica',
        cards: [
          { id: 'pr_i_1', topic: 'Indicadores e DO', q: 'Quem deve preencher a Declaração de Óbito em morte por causa externa?', a: 'Sempre o médico legista do IML, mesmo se o óbito ocorrer dias depois no hospital.', tip: 'Morte natural sem assistência médica em cidade com SVO vai para o SVO.' },
          { id: 'pr_i_2', topic: 'Indicadores e DO', q: 'Como se calcula o Coeficiente de Mortalidade Infantil?', a: '(Óbitos em menores de 1 ano / Nascidos vivos no mesmo local e ano) x 1.000.', tip: 'O componente neonatal precoce (0–6 dias) é o que mais pesa no Brasil.' },
          { id: 'pr_i_3', topic: 'Ética Médica', q: 'Quais as 3 únicas situações que permitem quebra do sigilo médico?', a: 'Justa causa, dever legal (ex.: notificação compulsória) e autorização por escrito do paciente.', tip: 'O sigilo permanece mesmo após o falecimento do paciente.' },
          { id: 'pr_i_4', topic: 'Vigilância', q: 'Cite 4 doenças de notificação compulsória IMEDIATA (até 24h):', a: 'Sarampo/rubéola, raiva humana, meningite meningocócica, febre amarela, botulismo, violência sexual e tentativa de suicídio.', tip: 'Tuberculose, hanseníase e sífilis adquirida são de notificação semanal.' }
        ]
      }
    ]
  },
  {
    slug: 'nefrologia',
    name: 'Nefrologia',
    materias: [
      {
        slug: 'ira',
        name: 'Injúria Renal Aguda (IRA)',
        cards: [
          { id: 'nf_i_1', topic: 'IRA', q: 'Quais os critérios KDIGO para diagnosticar IRA?', a: 'Aumento de Cr >= 0,3 mg/dL em 48h, OU Cr >= 1,5x o basal em 7 dias, OU diurese < 0,5 mL/kg/h por >= 6h.', tip: 'KDIGO 3: Cr >= 3x basal ou >= 4,0 mg/dL ou início de diálise.' },
          { id: 'nf_i_2', topic: 'IRA', q: 'Como diferenciar IRA pré-renal de Necrose Tubular Aguda (NTA)?', a: 'Pré-renal: FENa < 1%, Na+ urinário < 20, osmolaridade > 500. NTA: FENa > 2%, Na+ urinário > 40, cilindros granulosos pigmentados.', tip: 'Em uso de diurético, prefira FEUreia (< 35% sugere pré-renal).' },
          { id: 'nf_i_3', topic: 'IRA', q: 'Quais as indicações clássicas de diálise de urgência (AEIOU)?', a: 'Acidose refratária, Eletrólitos (hipercalemia refratária), Intoxicações dialisáveis, Overload (hipervolemia/EAP refratário) e Uremia sintomática (pericardite/encefalopatia).', tip: 'Pericardite urêmica é indicação absoluta imediata.' },
          { id: 'nf_i_4', topic: 'IRA', q: 'Qual a tríade clássica da nefrite intersticial aguda (NIA) medicamentosa?', a: 'Febre + exantema + eosinofilia/eosinofilúria após uso de AINE, betalactâmico ou IBP.', tip: 'Conduta principal: suspender a droga suspeita.' }
        ]
      },
      {
        slug: 'drc',
        name: 'Doença Renal Crônica (DRC)',
        cards: [
          { id: 'nf_d_1', topic: 'DRC', q: 'O que define Doença Renal Crônica?', a: 'TFG < 60 mL/min/1,73m² OU marcador de lesão renal (ex.: albuminúria >= 30 mg/g) persistente por >= 3 meses.', tip: 'As 2 principais causas no Brasil são HAS e Diabetes Mellitus.' },
          { id: 'nf_d_2', topic: 'DRC', q: 'Quais drogas comprovadamente retardam a progressão da DRC albuminúrica?', a: 'IECA ou BRA + inibidores de SGLT2.', tip: 'Nunca associe IECA + BRA juntos (aumenta IRA e hipercalemia sem benefício).' },
          { id: 'nf_d_3', topic: 'DRC', q: 'Qual a fisiopatologia do hiperparatireoidismo secundário na DRC?', a: 'Retenção de fósforo + queda de calcitriol (vitamina D ativa) -> hipocalcemia -> estímulo crônico de PTH.', tip: 'Alteração óssea clássica: osteíte fibrosa cística.' },
          { id: 'nf_d_4', topic: 'DRC', q: 'Antes de iniciar eritropoietina na anemia da DRC, o que é obrigatório checar?', a: 'Estoques de ferro (ferritina e saturação de transferrina), pois deficiência de ferro impede a resposta à EPO.', tip: 'Alvo de Hb na DRC em uso de EPO: 10–11,5 g/dL (nunca > 13, pelo risco trombótico).' }
        ]
      },
      {
        slug: 'eletrolitos-acido-base',
        name: 'Hipercalemia, Hiponatremia e Acidose',
        cards: [
          { id: 'nf_e_1', topic: 'Distúrbios Eletrolíticos', q: 'Qual a 1ª medicação na hipercalemia com alteração no ECG (onda T apiculada/QRS largo)?', a: 'Gluconato de cálcio 10% EV (estabiliza a membrana miocárdica em minutos, sem baixar o K+).', tip: 'Para jogar K+ para dentro da célula: glicoinsulinoterapia, beta-2 agonista e NaHCO3.' },
          { id: 'nf_e_2', topic: 'Distúrbios Eletrolíticos', q: 'Qual o limite máximo de elevação do sódio em 24h na hiponatremia crônica?', a: 'Máximo de 8 a 10 mEq/L em 24h (para evitar síndrome de desmielinização osmótica / mielinólise pontina).', tip: 'Se houver convulsão ou coma: bolus de NaCl 3% para subir rápido 4–6 mEq/L.' },
          { id: 'nf_e_3', topic: 'Distúrbios Eletrolíticos', q: 'Como calcular o ânion-gap e quais as principais causas de AG aumentado?', a: 'AG = Na+ - (Cl- + HCO3-) [normal 8–12]. Causas: Cetoacidose, Acidose lática, Uremia e Intoxicações (metanol/salicilato).', tip: 'Diarreia e acidose tubular renal dão acidose hiperclorêmica (AG normal).' },
          { id: 'nf_e_4', topic: 'Distúrbios Eletrolíticos', q: 'Qual a fórmula de Winter para verificar compensação respiratória na acidose metabólica?', a: 'pCO2 esperada = (1,5 x HCO3) + 8 (± 2).', tip: 'Se pCO2 real > esperada, há acidose respiratória associada.' }
        ]
      },
      {
        slug: 'glomerulopatias',
        name: 'Síndrome Nefrótica e GNPE',
        cards: [
          { id: 'nf_g_1', topic: 'Glomerulopatias', q: 'O que define a síndrome nefrótica e qual a causa mais comum em crianças vs adultos?', a: 'Proteinúria >= 3,5 g/24h (criança >= 50 mg/kg/dia) + hipoalbuminemia + edema + dislipidemia. Crianças: Lesões Mínimas. Adultos: Membranosa / GESF.', tip: 'Complicações clássicas: trombose venosa renal (perda de antitrombina III) e PBE por pneumococo.' },
          { id: 'nf_g_2', topic: 'Glomerulopatias', q: 'Qual o comportamento do complemento na Glomerulonefrite Pós-Estreptocócica (GNPE)?', a: 'C3 (e CH50) baixos com C4 normal, normalizando em até 8 semanas.', tip: 'Período de incubação: 1–2 sem após faringite ou 2–6 sem após impetigo.' },
          { id: 'nf_g_3', topic: 'Glomerulopatias', q: 'Como diferenciar Nefropatia por IgA (Doença de Berger) de GNPE?', a: 'Berger: hematúria macroscópica SIN-faringítica (1–3 dias após IVAS) e complemento NORMAL.', tip: 'GNPE tem latência maior (1–3 semanas) e consome C3.' },
          { id: 'nf_g_4', topic: 'Glomerulopatias', q: 'Quando indicar biópsia renal na GNPE típica da criança?', a: 'Apenas se atipia: C3 baixo > 8 semanas, anúria/IRA rapidamente progressiva, síndrome nefrótica persistente ou hematúria macroscópica > 4 semanas.', tip: 'Na GNPE típica, o tratamento é suporte (diurético + anti-hipertensivo).' }
        ]
      }
    ]
  },
  {
    slug: 'neurologia',
    name: 'Neurologia',
    materias: [
      {
        slug: 'avc',
        name: 'AVC Isquêmico e HSA',
        cards: [
          { id: 'ne_a_1', topic: 'AVC e HSA', q: 'Qual o 1º exame obrigatório na suspeita de AVC agudo e qual a janela da alteplase EV?', a: 'TC de crânio sem contraste (para excluir hemorragia). Janela da trombólise EV: até 4,5 horas.', tip: 'PA alvo antes de trombolisar: < 185/110 mmHg.' },
          { id: 'ne_a_2', topic: 'AVC e HSA', q: 'Quando NÃO reduzir a PA no AVC isquêmico agudo?', a: 'Se o paciente NÃO for trombolisado, só tratar PA se >= 220/120 mmHg (salvo EAP/dissecção/IAM).', tip: 'Baixar a PA precocemente prejudica a perfusão da área de penumbra.' },
          { id: 'ne_a_3', topic: 'AVC e HSA', q: 'Qual a clínica típica da HSA e o que fazer se a TC vier normal com alta suspeita?', a: 'Cefaleia súbita em "trovoada" + rigidez de nuca. Se TC normal, realizar punção lombar (xantocromia / hemácias persistentes).', tip: 'Nimodipino VO previne vasoespasmo secundário.' },
          { id: 'ne_a_4', topic: 'AVC e HSA', q: 'Qual a janela para trombectomia mecânica em oclusão de grande vaso cerebral?', a: 'Até 6 horas (podendo chegar até 24 horas em selecionados com penumbra viável na perfusão/mismatch).', tip: 'A artéria mais frequentemente acometida no AVCi é a cerebral média.' }
        ]
      },
      {
        slug: 'epilepsia-cefaleias',
        name: 'Epilepsia e Cefaleias',
        cards: [
          { id: 'ne_e_1', topic: 'Epilepsia e Cefaleias', q: 'Qual a sequência medicamentosa do estado de mal epiléptico?', a: '1ª linha: benzodiazepínico (diazepam EV / midazolam IM). 2ª linha: fenitoína EV (ou valproato/levetiracetam). 3ª linha: IOT + anestésico contínuo.', tip: 'Cheque sempre a glicemia capilar imediatamente.' },
          { id: 'ne_e_2', topic: 'Epilepsia e Cefaleias', q: 'Como diferenciar crise de ausência típica de crise focal disperceptiva?', a: 'Ausência: criança, duração muito curta (5–15s), sem aura nem pós-ictal, desencadeada por hiperventilação, EEG espícula-onda 3 Hz.', tip: '1ª escolha na ausência: etossuximida (ou ácido valproico).' },
          { id: 'ne_e_3', topic: 'Epilepsia e Cefaleias', q: 'Qual o tratamento abortivo clássico da cefaleia em salvas?', a: 'Oxigênio a 100% em alto fluxo (máscara não reinalante) + sumatriptano subcutâneo.', tip: 'Dor periorbitária excruciante curta (15–180 min) com lacrimejamento/congestão nasal ipsilateral.' },
          { id: 'ne_e_4', topic: 'Epilepsia e Cefaleias', q: 'Quais os sinais de alarme (red flags — SNOOP) na cefaleia que exigem neuroimagem?', a: 'Sintomas sistêmicos/imunossupressão, déficit neurológico, início súbito (trovoada), início > 50 anos ou mudança de padrão/piora progressiva.', tip: 'Na enxaqueca, profilaxia entra se >= 3–4 crises/mês ou crises incapacitantes.' }
        ]
      },
      {
        slug: 'neuromuscular',
        name: 'Guillain-Barré e Miastenia Gravis',
        cards: [
          { id: 'ne_n_1', topic: 'Neuromuscular', q: 'Qual a apresentação clássica da Síndrome de Guillain-Barré e o achado no líquor?', a: 'Paralisia flácida ascendente simétrica + arreflexia pós-infecção (Campylobacter). Líquor: dissociação proteico-citológica.', tip: 'Tratamento: imunoglobulina EV ou plasmaférese (corticoide NÃO funciona).' },
          { id: 'ne_n_2', topic: 'Neuromuscular', q: 'Qual a principal complicação fatal a vigiar no Guillain-Barré?', a: 'Insuficiência respiratória por fraqueza diafragmática (vigiar capacidade vital) e disautonomia.', tip: 'Evite succinilcolina na intubação pelo risco de hipercalemia.' },
          { id: 'ne_n_3', topic: 'Neuromuscular', q: 'Como se manifesta a Miastenia Gravis e qual o principal anticorpo?', a: 'Fraqueza flutuante fatigável (piora ao longo do dia — ptose e diplopia). Anticorpo anti-receptor de acetilcolina (anti-AChR).', tip: 'Sempre solicite TC de tórax para pesquisar timoma.' },
          { id: 'ne_n_4', topic: 'Neuromuscular', q: 'Qual o tratamento sintomático inicial da Miastenia Gravis e o da crise miastênica?', a: 'Sintomático: piridostigmina (anticolinesterásico). Crise miastênica: suporte ventilatório + imunoglobulina EV ou plasmaférese.', tip: 'Aminoglicosídeos e magnésio podem precipitar crise miastênica.' }
        ]
      },
      {
        slug: 'parkinson-demencias',
        name: 'Parkinson, Demências e Morte Encefálica',
        cards: [
          { id: 'ne_p_1', topic: 'Parkinson e Demências', q: 'Qual sinal é obrigatório para diagnosticar síndrome parkinsoniana?', a: 'Bradicinesia + pelo menos 1 entre tremor de repouso (assimétrico) ou rigidez em roda denteada.', tip: 'Levodopa + carbidopa/benserazida é a droga mais eficaz.' },
          { id: 'ne_p_2', topic: 'Parkinson e Demências', q: 'Qual a tríade clínica da demência por corpos de Lewy?', a: 'Flutuação cognitiva + alucinações visuais vívidas precoces + parkinsonismo.', tip: 'Hipersensibilidade grave a antipsicóticos típicos (evitar haloperidol).' },
          { id: 'ne_p_3', topic: 'Parkinson e Demências', q: 'Qual a tríade de Hakim-Adams na Hidrocefalia de Pressão Normal?', a: 'Alteração da marcha (magnética/apráxica) + demência + incontinência urinária.', tip: 'É uma causa potencialmente reversível de demência (derivação ventriculoperitoneal).' },
          { id: 'ne_p_4', topic: 'Morte Encefálica', q: 'Quais as etapas obrigatórias do protocolo brasileiro de morte encefálica?', a: '2 exames clínicos (por médicos diferentes capacitados) + 1 teste de apneia + 1 exame complementar (após pré-requisitos preenchidos).', tip: 'Pré-requisitos: causa irreversível conhecida, T >= 35°C, SatO2 > 94%, PAS >= 100 (ou PAM >= 65) e ausência de sedativos/distúrbios graves.' }
        ]
      }
    ]
  },
  {
    slug: 'obstetricia',
    name: 'Obstetrícia',
    materias: [
      {
        slug: 'pre-eclampsia',
        name: 'Pré-eclâmpsia e Eclâmpsia',
        cards: [
          { id: 'ob_p_1', topic: 'Pré-eclâmpsia', q: 'O que define pré-eclâmpsia na gestação?', a: 'HAS após 20 semanas (PA >= 140/90) associada a proteinúria OU lesão de órgão-alvo (plaquetas < 100 mil, Cr >= 1,1, transaminases 2x, EAP ou sintomas cerebrais/visuais).', tip: 'Não precisa mais de proteinúria se houver lesão de órgão-alvo.' },
          { id: 'ob_p_2', topic: 'Pré-eclâmpsia', q: 'Qual a droga de escolha para prevenir e tratar convulsões na eclâmpsia?', a: 'Sulfato de magnésio EV/IM (esquema Zuspan ou Pritchard).', tip: 'Nunca use fenitoína ou diazepam como 1ª linha na eclâmpsia.' },
          { id: 'ob_p_3', topic: 'Pré-eclâmpsia', q: 'Quais os 3 parâmetros para vigiar intoxicação por sulfato de magnésio e qual o antídoto?', a: 'Reflexo patelar (primeiro a desaparecer), FR (>= 16 irpm) e diurese (>= 25–30 mL/h). Antídoto: gluconato de cálcio 10% 10 mL EV lento.', tip: 'Na crise hipertensiva gestacional (PA >= 160/110): hidralazina EV ou nifedipina VO.' },
          { id: 'ob_p_4', topic: 'Pré-eclâmpsia', q: 'Como prevenir pré-eclâmpsia em gestantes de alto risco?', a: 'AAS em baixa dose (100–150 mg/noite) iniciado entre 12 e 16 semanas (+ cálcio se baixa ingesta).', tip: 'Na Síndrome HELLP: Hemólise, Enzimas hepáticas elevadas e Plaquetas < 100.000.' }
        ]
      },
      {
        slug: 'placenta-previa-dpp',
        name: 'Placenta Prévia e DPP',
        cards: [
          { id: 'ob_s_1', topic: 'Placenta Prévia e DPP', q: 'Como diferenciar placenta prévia de descolamento prematuro de placenta (DPP)?', a: 'Placenta prévia: sangramento vermelho vivo, INDOLOR, útero com tônus normal, sem sofrimento fetal inicial. DPP: dor intensa, HIPERTONIA uterina ("útero lenhoso") e sofrimento fetal.', tip: 'Na suspeita de placenta prévia, o toque vaginal é PROIBIDO antes do USG.' },
          { id: 'ob_s_2', topic: 'Placenta Prévia e DPP', q: 'Qual a conduta imediata no DPP com feto vivo vs feto morto?', a: 'Feto vivo e viável: cesárea imediata (salvo parto vaginal iminente). Feto morto: preferir via vaginal com amniotomia se mãe estável.', tip: 'Amniotomia precoce no DPP reduz pressão intrauterina e risco de CIVD/útero de Couvelaire.' },
          { id: 'ob_s_3', topic: 'Placenta Prévia e DPP', q: 'Qual o principal fator de risco para DPP e para placenta prévia/acretismo?', a: 'DPP: hipertensão arterial (além de trauma/tabagismo/cocaína). Placenta prévia/acretismo: cesárea prévia.', tip: 'Placenta prévia + cesárea anterior obriga a pesquisar acretismo placentário.' },
          { id: 'ob_s_4', topic: 'Placenta Prévia e DPP', q: 'O que caracteriza a rotura de vasa prévia?', a: 'Sangramento vaginal súbito logo após a rotura das membranas acompanhado de sofrimento fetal agudo grave (sangue é fetal!).', tip: 'Exige cesárea de emergência imediata.' }
        ]
      },
      {
        slug: 'hpp',
        name: 'Hemorragia Pós-Parto (HPP)',
        cards: [
          { id: 'ob_h_1', topic: 'HPP', q: 'Quais são os 4 Ts da HPP e qual o mais comum?', a: 'Tônus (atonia uterina — 70–80%), Trauma (lacerações), Tecido (restos placentários) e Trombina (coagulopatia).', tip: 'Prevenção universal no 3º período: ocitocina 10 UI IM logo após o nascimento.' },
          { id: 'ob_h_2', topic: 'HPP', q: 'Qual a conduta imediata diante de atonia uterina?', a: 'Massagem uterina bimanual + ocitocina EV + ácido tranexâmico 1g EV (nas primeiras 3h).', tip: '2ª linha uterotônica: metilergometrina (evitar em hipertensas!) e misoprostol.' },
          { id: 'ob_h_3', topic: 'HPP', q: 'Quando usar o balão de tamponamento intrauterino (Bakri) e a sutura de B-Lynch?', a: 'Na atonia uterina refratária aos uterotônicos (balão antes de cirurgia; B-Lynch se falha ou durante cesárea).', tip: 'Índice de choque (FC/PAS) >= 0,9 alerta para hemorragia grave.' },
          { id: 'ob_h_4', topic: 'HPP', q: 'Qual a primeira conduta se o útero está bem contraído (globo de Pinard) mas o sangramento continua?', a: 'Revisar canal de parto (colo, vagina e períneo) para descartar Trauma/laceração e restos placentários.', tip: 'Útero contraído descarta atonia como causa principal.' }
        ]
      },
      {
        slug: 'dmg-sifilis-prematuridade',
        name: 'DM Gestacional, Sífilis e Prematuridade',
        cards: [
          { id: 'ob_g_1', topic: 'DM Gestacional', q: 'Como diagnosticar DMG no 1º trimestre vs 24–28 semanas?', a: '1º tri: glicemia jejum 92–125 mg/dL (>= 126 é DM prévio). 24–28 sem: TOTG 75g com >= 1 valor alterado (jejum >= 92, 1h >= 180 ou 2h >= 153).', tip: 'Tratamento inicial: dieta + exercício; se não atingir metas, insulina.' },
          { id: 'ob_g_2', topic: 'Sífilis na Gestação', q: 'O que define tratamento adequado da sífilis na gestação?', a: 'Penicilina benzatina na dose certa ao estágio, iniciada >= 30 dias antes do parto, com queda esperada do VDRL.', tip: 'Gestante alérgica à penicilina deve ser dessensibilizada e tratada com penicilina.' },
          { id: 'ob_g_3', topic: 'Prematuridade', q: 'Quais as janelas de idade gestacional para corticoide antenatal e sulfato de magnésio neuroprotetor?', a: 'Corticoide (maturação pulmonar): 24 a 34 semanas. Sulfato de magnésio neuroprotetor: < 32 semanas em parto iminente.', tip: 'Na RPMO pré-termo (24–34 sem) sem infecção: expectante + corticoide + ATB de latência (ampicilina + azitromicina).' },
          { id: 'ob_g_4', topic: 'Aloimunização Rh', q: 'Quando aplicar imunoglobulina anti-D na gestante Rh negativo com Coombs indireto negativo?', a: 'Na 28ª semana, após qualquer sangramento/procedimento invasivo e até 72h pós-parto (se RN Rh positivo).', tip: 'Se Coombs indireto >= 1:16, acompanhar PVS-ACM fetal no Doppler.' }
        ]
      }
    ]
  },
  {
    slug: 'oftalmologia',
    name: 'Oftalmologia',
    materias: [
      {
        slug: 'glaucoma',
        name: 'Glaucoma Agudo e Crônico',
        cards: [
          { id: 'of_g_1', topic: 'Glaucoma', q: 'Como reconhecer o glaucoma agudo de ângulo fechado?', a: 'Dor ocular intensa, halos coloridos, visão turva, hiperemia pericorneana, córnea opaca, pupila em média midríase fixa e globo pétreo.', tip: 'Pode causar náuseas/vômitos e simular abdome agudo.' },
          { id: 'of_g_2', topic: 'Glaucoma', q: 'Qual a conduta imediata e definitiva no glaucoma agudo?', a: 'Imediata: acetazolamida VO/EV + manitol EV + colírios hipotensores (timolol/brimonidina) + pilocarpina após baixar PIO. Definitiva: iridotomia periférica a laser.', tip: 'Evite anticolinérgicos/midriáticos.' },
          { id: 'of_g_3', topic: 'Glaucoma', q: 'Qual o achado de fundo de olho típico do glaucoma primário de ângulo aberto?', a: 'Aumento da escavação do disco óptico (relação E/D > 0,6 ou assimetria > 0,2) com perda periférica progressiva.', tip: '1ª linha tópica: análogos de prostaglandina (latanoprosta).' },
          { id: 'of_g_4', topic: 'Glaucoma', q: 'Qual a tríade clássica do glaucoma congênito no lactente?', a: 'Lacrimejamento (epífora) + fotofobia + blefaroespasmo (além de buftalmia/córnea grande e opaca).', tip: 'Tratamento é cirúrgico (goniotomia/trabeculotomia).' }
        ]
      },
      {
        slug: 'retina',
        name: 'Retinopatias e Descolamento de Retina',
        cards: [
          { id: 'of_r_1', topic: 'Retina', q: 'O que define a transição para retinopatia diabética proliferativa?', a: 'Presença de neovasos (no disco óptico ou na retina), com risco de hemorragia vítrea.', tip: 'Tratamento: panfotocoagulação a laser e/ou anti-VEGF intravítreo.' },
          { id: 'of_r_2', topic: 'Retina', q: 'O que define os graus III e IV na retinopatia hipertensiva (Keith-Wagener)?', a: 'Grau III: hemorragias em chama de vela e exsudatos algodonosos/duros. Grau IV: grau III + papiledema.', tip: 'Grau IV indica hipertensão arterial maligna.' },
          { id: 'of_r_3', topic: 'Retina', q: 'Quais os sintomas clássicos do descolamento de retina?', a: 'Fotopsias (flashes de luz) + moscas volantes súbitas seguidos de perda de campo visual em "cortina".', tip: 'Urgência oftalmológica.' },
          { id: 'of_r_4', topic: 'Retina', q: 'Qual o achado clássico de fundo de olho na oclusão de artéria vs veia central da retina?', a: 'Artéria: retina pálida com "mancha vermelho-cereja" na mácula. Veia: "tempestade de sangue" (hemorragias difusas nos 4 quadrantes).', tip: 'Ambas causam perda visual súbita e indolor.' }
        ]
      },
      {
        slug: 'olho-vermelho-pediatria',
        name: 'Olho Vermelho, Uveíte e Pediátrica',
        cards: [
          { id: 'of_o_1', topic: 'Olho Vermelho', q: 'Como diferenciar uveíte anterior aguda de conjuntivite?', a: 'Uveíte: dor profunda, fotofobia, hiperemia ciliar (pericerática) e miose. Conjuntivite: secreção, ardor e pupila normal.', tip: 'Investigar espondiloartrites (HLA-B27) e sífilis na uveíte anterior.' },
          { id: 'of_o_2', topic: 'Oftalmologia Pediátrica', q: 'O que a leucocoria (ausência do reflexo vermelho) no RN obriga a descartar?', a: 'Catarata congênita e retinoblastoma.', tip: 'Teste do olhinho deve ser feito ainda na maternidade (até 72h).' },
          { id: 'of_o_3', topic: 'Oftalmologia Pediátrica', q: 'Como diferenciar oftalmia neonatal por gonococo vs clamídia pelo tempo de início?', a: 'Gonococo: 2 a 5 dias, purulenta abundante (risco de perfuração corneana). Clamídia: 5 a 14 dias.', tip: 'Profilaxia ao nascer (Credé/iodopovidona) previne a forma gonocócica.' },
          { id: 'of_o_4', topic: 'Urgência Ocular', q: 'Qual a conduta imediata na queimadura ocular química (álcali ou ácido)?', a: 'Irrigação imediata e abundante com SF 0,9% ou água por 15–30 minutos antes de qualquer exame.', tip: 'Álcalis penetram mais fundo por necrose de liquefação.' }
        ]
      }
    ]
  },
  {
    slug: 'ortopedia',
    name: 'Ortopedia',
    materias: [
      {
        slug: 'fratura-exposta-compartimental',
        name: 'Fratura Exposta e Síndrome Compartimental',
        cards: [
          { id: 'or_e_1', topic: 'Fratura Exposta', q: 'Qual a conduta inicial obrigatória na fratura exposta na emergência?', a: 'Antibiótico EV precoce (cefalosporina 1ª ger; + aminoglicosídeo se Gustilo III) + antitetânica + curativo estéril e imobilização antes do centro cirúrgico.', tip: 'Não reduza osso exposto contaminado na sala de emergência antes do desbridamento.' },
          { id: 'or_e_2', topic: 'Síndrome Compartimental', q: 'Qual o sinal mais precoce da síndrome compartimental aguda e qual o tratamento?', a: 'Dor desproporcional que piora ao estiramento passivo dos dedos. Tratamento: retirar gesso/curativo e fasciotomia de emergência.', tip: 'Não espere o pulso sumir — ausência de pulso é sinal tardio.' },
          { id: 'or_e_3', topic: 'Luxação de Ombro', q: 'Qual o nervo mais lesado na luxação anterior de ombro e como testar?', a: 'Nervo axilar: sensibilidade na face lateral do ombro (deltoide) e contração do deltoide.', tip: 'Sinal clássico à inspeção: sinal da dragona.' },
          { id: 'or_e_4', topic: 'Fraturas', q: 'Qual a conduta na dor na tabaqueira anatômica após queda com RX inicial normal?', a: 'Imobilizar polegar/punho (gesso escafoide) e repetir RX ou RNM em 10–14 dias pelo risco de necrose avascular.', tip: 'A vascularização do escafoide é retrógrada.' }
        ]
      },
      {
        slug: 'fraturas-comuns',
        name: 'Fraturas (Colles, Fêmur, Supracondiliana e Ottawa)',
        cards: [
          { id: 'or_f_1', topic: 'Fraturas', q: 'Qual a deformidade clássica da fratura de Colles?', a: 'Fratura do rádio distal com desvio dorsal ("deformidade em garfo"), típica de queda com punho estendido em idosas.', tip: 'Fratura de Smith tem desvio volar ("pá de jardineiro").' },
          { id: 'or_f_2', topic: 'Fraturas', q: 'Qual a complicação típica da fratura de colo femoral desviada vs transtrocanteriana?', a: 'Colo femoral: necrose avascular da cabeça femoral. Transtrocanteriana: consolidação viciosa/sangramento maior.', tip: 'Idoso com fratura desviada de colo geralmente vai para artroplastia.' },
          { id: 'or_f_3', topic: 'Fraturas', q: 'Qual a complicação temida na fratura supracondiliana de úmero em crianças?', a: 'Lesão da artéria braquial (contratura isquêmica de Volkmann) e do nervo interósseo anterior (não faz o sinal de "OK").', tip: 'É a fratura do cotovelo mais comum na infância.' },
          { id: 'or_f_4', topic: 'Regras de Ottawa', q: 'Quando solicitar RX de tornozelo pelas regras de Ottawa?', a: 'Dor maleolar + incapacidade de dar 4 passos OU dor à palpação dos 6 cm distais da borda posterior/ponta do maléolo lateral ou medial.', tip: 'Para pé: dor no navicular ou na base do 5º metatarso.' }
        ]
      },
      {
        slug: 'ortopedia-pediatrica',
        name: 'Quadril na Criança, DDQ e Osteomielite',
        cards: [
          { id: 'or_p_1', topic: 'Quadril na Criança', q: 'Quais os 4 critérios de Kocher para artrite séptica do quadril?', a: 'Febre > 38,5°C, recusa em apoiar o membro, leucocitose > 12.000 e VHS > 40 (ou PCR > 2).', tip: '>= 3 critérios indica alta probabilidade de artrite séptica (drenagem + ATB EV).' },
          { id: 'or_p_2', topic: 'Quadril na Criança', q: 'Como diferenciar Legg-Calvé-Perthes de Epifisiólise Proximal do Fêmur?', a: 'Perthes: menino magro 4–8 anos (necrose avascular). Epifisiólise: adolescente 10–15 anos obeso com rotação externa ao fletir o quadril (sinal de Drehman).', tip: 'Ambas podem cursar apenas com dor referida no joelho.' },
          { id: 'or_p_3', topic: 'DDQ', q: 'Qual a diferença entre as manobras de Barlow e Ortolani no RN?', a: 'Barlow luxa o quadril instável; Ortolani reduz o quadril já luxado (clique palpável).', tip: 'Exame antes de 4–6 meses é USG; tratamento precoce: suspensório de Pavlik.' },
          { id: 'or_p_4', topic: 'Osteomielite', q: 'Qual o agente mais comum da osteomielite aguda e o exame mais sensível precoce?', a: 'Staphylococcus aureus (em falciformes lembrar de Salmonella). Exame precoce mais sensível: RNM.', tip: 'O RX simples só mostra alteração após 10–14 dias.' }
        ]
      }
    ]
  },
  {
    slug: 'otorrinologia',
    name: 'Otorrinologia',
    materias: [
      {
        slug: 'otites-vertigem',
        name: 'Otites, Mastoidite e Vertigem (VPPB)',
        cards: [
          { id: 'ot_o_1', topic: 'Otites', q: 'Quando o antibiótico é obrigatório na Otite Média Aguda (OMA)?', a: '< 6 meses, < 2 anos bilateral, otorreia ou quadro grave (febre >= 39°C / dor intensa). Droga de escolha: amoxicilina.', tip: 'Agentes: S. pneumoniae, H. influenzae não tipável e M. catarrhalis.' },
          { id: 'ot_o_2', topic: 'Mastoidite', q: 'Como reconhecer a mastoidite aguda pós-OMA?', a: 'Febre persistente + dor/edema retroauricular + apagamento do sulco retroauricular com deslocamento anterior/inferior da orelha.', tip: 'Exige internação, TC de mastoides e ATB EV.' },
          { id: 'ot_o_3', topic: 'Otite Externa Maligna', q: 'Qual o perfil do paciente e o agente da otite externa maligna?', a: 'Idoso diabético/imunossuprimido com otalgia intensa, tecido de granulação no conduto e paralisia facial. Agente: Pseudomonas aeruginosa.', tip: 'Tratamento: ciprofloxacino / antipseudomonas EV + controle glicêmico.' },
          { id: 'ot_o_4', topic: 'Vertigem', q: 'Como diagnosticar e tratar a VPPB?', a: 'Diagnóstico: manobra de Dix-Hallpike (nistagmo torsional com latência e fadiga). Tratamento: manobra de reposicionamento de Epley.', tip: 'Crises curtas (< 1 min) ao virar a cabeça, sem perda auditiva.' }
        ]
      },
      {
        slug: 'faringite-vias-aereas',
        name: 'Faringite, Abscesso, Crupe e Epiglotite',
        cards: [
          { id: 'ot_f_1', topic: 'Faringite', q: 'Quais os critérios de Centor e o tratamento padrão da faringite estreptocócica?', a: 'Febre, exsudato amigdaliano, adenopatia cervical anterior dolorosa e ausência de tosse. Tratamento: penicilina benzatina IM dose única (ou amoxicilina 10 dias).', tip: 'Objetivo principal: prevenir febre reumática (pode iniciar até 9 dias).' },
          { id: 'ot_f_2', topic: 'Abscesso Periamigdaliano', q: 'Qual a tríade do abscesso periamigdaliano e qual a conduta?', a: 'Odinofagia intensa + trismo + desvio da úvula para o lado contralateral. Conduta: punção/drenagem + ATB EV.', tip: 'Voz abafada de "batata quente" é típica.' },
          { id: 'ot_f_3', topic: 'Crupe', q: 'Qual o agente do crupe viral e o tratamento na emergência?', a: 'Vírus Parainfluenza. Tratamento: dexametasona dose única para todos + nebulização com adrenalina se estridor em repouso.', tip: 'RX cervical: sinal da "torre de igreja".' },
          { id: 'ot_f_4', topic: 'Epiglotite', q: 'Qual a clínica da epiglotite aguda e o que NÃO fazer?', a: 'Febre alta, início súbito, sialorreia, estridor e posição do tripé. NÃO usar abaixador de língua antes de assegurar a via aérea.', tip: 'Agente clássico: Haemophilus influenzae tipo b.' }
        ]
      },
      {
        slug: 'rinossinusite-epistaxe',
        name: 'Rinossinusite Aguda e Epistaxe',
        cards: [
          { id: 'ot_r_1', topic: 'Rinossinusite', q: 'Quais os 3 critérios que indicam rinossinusite aguda BACTERIANA?', a: 'Sintomas > 10 dias sem melhora, OU quadro grave inicial (febre >= 39°C + secreção purulenta >= 3–4 dias), OU "dupla piora".', tip: 'Não peça RX ou TC na rinossinusite aguda não complicada.' },
          { id: 'ot_r_2', topic: 'Rinossinusite', q: 'Qual o antibiótico de 1ª escolha na rinossinusite bacteriana aguda?', a: 'Amoxicilina ou amoxicilina-clavulanato (além de lavagem nasal e corticoide tópico).', tip: 'Edema periorbitário com proptose/dor à movimentação ocular indica celulite orbitária (internação + TC + ATB EV).' },
          { id: 'ot_r_3', topic: 'Epistaxe', q: 'Qual o local mais comum da epistaxe anterior e a 1ª medida?', a: 'Plexo de Kiesselbach (área de Little). Medida inicial: compressão digital das asas nasais por 10–15 min com cabeça fletida para frente.', tip: 'Epistaxe posterior (idoso hipertenso) vem da artéria esfenopalatina e precisa de tampão posterior.' },
          { id: 'ot_r_4', topic: 'Surdez Súbita', q: 'O que define surdez súbita neurossensorial e qual o tratamento urgente?', a: 'Perda >= 30 dB em 3 frequências contíguas em até 72h. Conduta: corticoide sistêmico em dose alta imediato + RNM.', tip: 'Quanto mais precoce o corticoide, maior a chance de recuperação.' }
        ]
      }
    ]
  },
  {
    slug: 'pediatria',
    name: 'Pediatria',
    materias: [
      {
        slug: 'reanimacao-ictericia',
        name: 'Reanimação Neonatal e Icterícia',
        cards: [
          { id: 'pe_n_1', topic: 'Reanimação Neonatal', q: 'Quais as 3 perguntas ao nascer e qual a FiO2 inicial da VPP em RN >= 34 semanas?', a: 'Termo? Respirando/chorando? Tônus em flexão? VPP em >= 34 sem inicia com ar ambiente (FiO2 21%).', tip: 'Iniciar VPP no minuto de ouro (60s) se FC < 100 ou apneia/respiração irregular.' },
          { id: 'pe_n_2', topic: 'Reanimação Neonatal', q: 'Quando iniciar massagem cardíaca no recém-nascido e em qual relação?', a: 'Se FC < 60 bpm após 30 segundos de VPP eficaz com técnica corrigida (e IOT). Relação 3 compressões : 1 ventilação (FiO2 100%).', tip: 'Antes da massagem, sempre cheque se a VPP está expandindo o tórax.' },
          { id: 'pe_n_3', topic: 'Icterícia Neonatal', q: 'Quais sinais definem icterícia neonatal PATOLÓGICA?', a: 'Início < 24h de vida, aumento de BT > 5 mg/dL/dia, predomínio de BD (>= 1–2 mg/dL) ou persistência > 14 dias no termo.', tip: 'Incompatibilidade ABO pode ocorrer já na 1ª gestação (mãe O, RN A ou B).' },
          { id: 'pe_n_4', topic: 'Icterícia Neonatal', q: 'Como diferenciar icterícia do aleitamento materno da icterícia do leite materno?', a: 'Do aleitamento: precoce (1ª semana), por baixa ingesta/perda de peso (corrigir pega). Do leite materno: tardia (> 7–14 dias), RN ganhando peso bem (manter amamentação).', tip: 'Colúria + acolia fecal em lactente = investigar atresia de vias biliares (cirurgia de Kasai precoce).' }
        ]
      },
      {
        slug: 'aleitamento-vacinas',
        name: 'Aleitamento Materno e Vacinas',
        cards: [
          { id: 'pe_a_1', topic: 'Aleitamento Materno', q: 'Quais as contraindicações maternas absolutas ao aleitamento no Brasil?', a: 'Mãe vivendo com HIV ou HTLV-1/2 (e galactosemia clássica no RN).', tip: 'Mastite, hepatite B/C e maioria dos medicamentos NÃO contraindicam.' },
          { id: 'pe_a_2', topic: 'Calendário Vacinal', q: 'Quais vacinas são aplicadas ao nascer pelo PNI?', a: 'BCG (intradérmica no deltoide direito) e Hepatite B.', tip: 'Adiar BCG se peso < 2 kg.' },
          { id: 'pe_a_3', topic: 'Calendário Vacinal', q: 'Quais as vacinas de rotina aos 2 meses no PNI?', a: 'Pentavalente, VIP (pólio inativada), Pneumo-10 e Rotavírus.', tip: 'Rotavírus tem idade limite estrita: 1ª dose até 3m15d e 2ª dose até 7m29d.' },
          { id: 'pe_a_4', topic: 'Calendário Vacinal', q: 'Qual o esquema da vacina Tríplice Viral e Febre Amarela no PNI?', a: 'Tríplice viral: 12 meses (+ Tetra viral aos 15 meses). Febre amarela: 9 meses + reforço aos 4 anos.', tip: 'Vacinas de vírus vivos atenuados são contraindicadas em imunossuprimidos graves e gestantes.' }
        ]
      },
      {
        slug: 'diarreia-desidratacao',
        name: 'Diarreia Aguda e Desidratação',
        cards: [
          { id: 'pe_d_1', topic: 'Diarreia Aguda', q: 'Como diferenciar os Planos A, B e C na diarreia infantil?', a: 'Plano A (sem desidratação): SRO em casa após cada evacuação. Plano B (alguma desidratação): TRO na unidade (50–100 mL/kg em 4–6h). Plano C (grave): SF 0,9% ou RL EV rápido.', tip: 'Associar zinco por 10–14 dias reduz duração e recorrência.' },
          { id: 'pe_d_2', topic: 'Diarreia Aguda', q: 'Qual o volume da expansão rápida no Plano C (desidratação grave) pelo MS?', a: 'SF 0,9% 100 mL/kg: em < 1 ano fazer 30 mL/kg em 1h + 70 mL/kg em 5h; em >= 1 ano fazer 30 mL/kg em 30 min + 70 mL/kg em 2h30.', tip: 'Não suspenda o aleitamento materno durante a TRO.' },
          { id: 'pe_d_3', topic: 'Desnutrição', q: 'Como diferenciar Marasmo de Kwashiorkor?', a: 'Marasmo: perda extrema de gordura/músculo ("cara de velho"), sem edema. Kwashiorkor: edema simétrico, hepatomegalia, cabelo em "sinal da bandeira" e lesões de pele.', tip: 'Na fase de estabilização: NÃO dar diurético nem ferro.' },
          { id: 'pe_d_4', topic: 'Gastro Pediátrica', q: 'Como diferenciar estenose hipertrófica de piloro de invaginação intestinal?', a: 'Piloro: lactente 2–8 sem com vômitos não biliosos em jato, fome voraz e alcalose hipoclorêmica. Invaginação: cólica paroxística, massa em salsicha e fezes em "geleia de framboesa".', tip: 'Invaginação sem peritonite trata-se com enema redutor.' }
        ]
      },
      {
        slug: 'bronquiolite-pneumonia',
        name: 'Bronquiolite e Pneumonia na Infância',
        cards: [
          { id: 'pe_r_1', topic: 'Bronquiolite', q: 'Qual o principal agente da bronquiolite e o que NÃO usar de rotina?', a: 'Vírus Sincicial Respiratório (VSR). NÃO usar corticoide nem broncodilatador de rotina; tratamento é suporte (O2 se SatO2 < 90–92%, hidratação e aspiração).', tip: 'Palivizumabe/nirsevimabe são usados na profilaxia de grupos de risco.' },
          { id: 'pe_r_2', topic: 'Pneumonia Infantil', q: 'Quais os cortes de taquipneia da OMS para pneumonia na infância?', a: '< 2 meses: >= 60 irpm; 2 a 11 meses: >= 50 irpm; 1 a 5 anos: >= 40 irpm.', tip: 'Tiragem subcostal ou estridor em repouso indicam gravidade/internação.' },
          { id: 'pe_r_3', topic: 'Pneumonia Infantil', q: 'Qual o antibiótico ambulatorial de escolha na PAC infantil (> 2 meses) vs < 2 meses?', a: '> 2 meses ambulatorial: amoxicilina VO. < 2 meses: sempre internar (ampicilina + gentamicina EV).', tip: 'Na pneumonia afebril do lactente (1–3 meses com conjuntivite prévia): pensar em Chlamydia trachomatis (tratar com macrolídeo).' },
          { id: 'pe_r_4', topic: 'Pneumonia Infantil', q: 'Piora após 48–72h de amoxicilina na PAC infantil: qual a 1ª suspeita a descartar?', a: 'Derrame pleural parapneumônico / empiema (solicitar RX/USG de tórax).', tip: 'Se derrame significativo, realizar toracocentese diagnóstica.' }
        ]
      },
      {
        slug: 'kawasaki-febre-reumatica',
        name: 'Doença de Kawasaki e Febre Reumática',
        cards: [
          { id: 'pe_k_1', topic: 'Kawasaki', q: 'Quais os critérios diagnósticos da Doença de Kawasaki?', a: 'Febre >= 5 dias + 4 de 5: conjuntivite bilateral não purulenta, alterações orais ("língua em framboesa"), exantema, alterações de extremidades e linfonodomegalia cervical unilateral >= 1,5 cm.', tip: 'Complicação mais temida: aneurisma de artérias coronárias.' },
          { id: 'pe_k_2', topic: 'Kawasaki', q: 'Qual o tratamento padrão da Doença de Kawasaki?', a: 'Imunoglobulina EV (2 g/kg dose única, idealmente até o 10º dia) + AAS.', tip: 'IGIV reduz o risco de aneurisma coronariano de ~25% para < 5%.' },
          { id: 'pe_k_3', topic: 'Febre Reumática', q: 'Quais os 5 critérios maiores de Jones na Febre Reumática?', a: 'Artrite (poliartrite migratória de grandes articulações), Cardite, Coreia de Sydenham, Eritema marginatum e Nódulos subcutâneos.', tip: 'Coreia isolada já fecha o diagnóstico.' },
          { id: 'pe_k_4', topic: 'Febre Reumática', q: 'Qual a droga da profilaxia secundária da Febre Reumática e qual a duração sem cardite?', a: 'Penicilina benzatina IM a cada 21 dias. Sem cardite: até 21 anos ou 5 anos após o último surto (o que for mais longo).', tip: 'Com cardite e lesão valvar residual: até 40 anos ou por toda a vida.' }
        ]
      }
    ]
  },
  {
    slug: 'pneumologia',
    name: 'Pneumologia',
    materias: [
      {
        slug: 'asma',
        name: 'Asma',
        cards: [
          { id: 'pn_a_1', topic: 'Asma', q: 'Como confirmar asma na espirometria?', a: 'Distúrbio obstrutivo (VEF1/CVF reduzido) com prova broncodilatadora positiva (aumento >= 12% e >= 200 mL no VEF1).', tip: 'Espirometria normal fora da crise não exclui asma.' },
          { id: 'pn_a_2', topic: 'Asma', q: 'Qual a mudança central da GINA no tratamento de manutenção da asma?', a: 'Nunca usar SABA isolado; todo asmático deve usar corticoide inalatório (Step 1–2 preferencial: CI + formoterol sob demanda).', tip: 'CI reduz exacerbações graves e mortalidade.' },
          { id: 'pn_a_3', topic: 'Asma', q: 'Qual o tratamento inicial da crise asmática moderada/grave na emergência?', a: 'SABA inalatório repetido + brometo de ipratrópio + corticoide sistêmico precoce (prednisona VO ou hidrocortisona EV) + O2 (alvo 93–95%).', tip: 'Na crise refratária grave: sulfato de magnésio EV.' },
          { id: 'pn_a_4', topic: 'Asma', q: 'Qual achado gasométrico indica fadiga respiratória iminente na crise asmática grave?', a: 'PaCO2 normal ou elevada (em paciente que deveria estar hiperventilando/alcalótico) + silêncio auscultatório.', tip: 'Sinal de alerta máximo para intubação.' }
        ]
      },
      {
        slug: 'dpoc',
        name: 'DPOC',
        cards: [
          { id: 'pn_d_1', topic: 'DPOC', q: 'Qual o critério espirométrico obrigatório para diagnosticar DPOC?', a: 'Relação VEF1/CVF < 0,70 PÓS-broncodilatador.', tip: 'A gravidade (GOLD 1–4) é definida pelo % do VEF1 previsto pós-BD.' },
          { id: 'pn_d_2', topic: 'DPOC', q: 'Quais as únicas medidas que comprovadamente aumentam sobrevida na DPOC?', a: 'Cessar tabagismo e oxigenoterapia domiciliar prolongada (se PaO2 <= 55 mmHg ou <= 59 com cor pulmonale/policitemia).', tip: 'Vacinação (influenza, pneumococo) reduz exacerbações.' },
          { id: 'pn_d_3', topic: 'DPOC', q: 'Qual a SatO2 alvo na exacerbação de DPOC e quando usar VNI?', a: 'SatO2 alvo: 88% a 92%. VNI (BiPAP) é indicada na acidose respiratória (pH < 7,35 com PaCO2 >= 45) ou dispneia grave.', tip: 'Excesso de O2 piora a hipercapnia (efeito Haldane + perda de vasoconstrição hipóxica).' },
          { id: 'pn_d_4', topic: 'DPOC', q: 'Qual a tríade de Anthonisen que indica antibiótico na exacerbação de DPOC?', a: 'Aumento da dispneia, aumento do volume do escarro e purulência do escarro (ATB se 3/3, ou 2/3 sendo um purulência, ou necessidade de VNI/VM).', tip: 'Corticoide sistêmico (prednisona 40 mg por 5 dias) acelera recuperação.' }
        ]
      },
      {
        slug: 'pac-derrame-pleural',
        name: 'PAC, Derrame Pleural e Empiema',
        cards: [
          { id: 'pn_p_1', topic: 'PAC', q: 'O que compõe o CURB-65 e quando internar?', a: 'Confusão mental, Ureia > 43–50, FR >= 30, PAS < 90 ou PAD <= 60, Idade >= 65. >= 2 pontos indica internação.', tip: 'Ambulatorial hígido: amoxicilina ou macrolídeo; com comorbidades: amoxi-clav + macrolídeo.' },
          { id: 'pn_p_2', topic: 'Derrame Pleural', q: 'Quais os critérios de Light para definir EXSUDATO (basta 1)?', a: 'Proteína pleural/sérica > 0,5; DHL pleural/sérica > 0,6; ou DHL pleural > 2/3 do LSN sérico.', tip: 'Principais causas de transudato: IC, cirrose e síndrome nefrótica.' },
          { id: 'pn_p_3', topic: 'Empiema', q: 'Quais achados do líquido pleural indicam drenagem torácica imediata?', a: 'Pus franco, Gram/cultura positiva, pH < 7,20, glicose < 40–60 mg/dL ou DHL > 1.000.', tip: 'Derrame parapneumônico simples resolve apenas com antibiótico.' },
          { id: 'pn_p_4', topic: 'TB Pleural', q: 'Como se apresenta o líquido pleural na tuberculose?', a: 'Exsudato linfocítico (> 75%), ADA elevada (> 40 U/L) e raras células mesoteliais.', tip: 'Padrão-ouro: biópsia pleural com granuloma caseoso.' }
        ]
      },
      {
        slug: 'tep-ca-pulmao',
        name: 'TEP e Câncer de Pulmão',
        cards: [
          { id: 'pn_t_1', topic: 'TEP', q: 'Qual o exame confirmatório padrão de TEP em estáveis vs instáveis?', a: 'Estável: Angiotomografia de tórax. Instável sem poder ir à TC: ecocardiograma à beira-leito (disfunção de VD) para guiar trombólise.', tip: 'D-dímero só serve para EXCLUIR TEP quando a probabilidade clínica (Wells) é baixa/intermediária.' },
          { id: 'pn_t_2', topic: 'TEP', q: 'Qual a alteração mais comum no ECG no TEP?', a: 'Taquicardia sinusal (S1Q3T3 é clássico, porém menos frequente).', tip: 'TEP com instabilidade hemodinâmica (maciço) indica trombólise sistêmica.' },
          { id: 'pn_t_3', topic: 'Câncer de Pulmão', q: 'Qual tipo histológico é mais comum em não fumantes e qual causa mais SIADH/Cushing?', a: 'Mais comum geral/não fumantes: Adenocarcinoma (periférico). Paraneoplasias (SIADH, Cushing, Eaton-Lambert): Pequenas Células (Oat cell).', tip: 'Epidermoide (central/cavitário) causa hipercalcemia por PTHrP.' },
          { id: 'pn_t_4', topic: 'Câncer de Pulmão', q: 'Qual exame é usado no rastreamento de câncer de pulmão em grandes tabagistas?', a: 'TC de tórax de baixa dose anual (ex.: 50–80 anos com carga >= 20 maços-ano).', tip: 'Nódulo pulmonar solitário com calcificação central/em pipoca sugere benignidade (hamartoma/granuloma).' }
        ]
      }
    ]
  },
  {
    slug: 'psiquiatria',
    name: 'Psiquiatria',
    materias: [
      {
        slug: 'depressao-ansiedade',
        name: 'Depressão, Ansiedade e Suicídio',
        cards: [
          { id: 'ps_d_1', topic: 'Depressão', q: 'Qual a duração mínima do Episódio Depressivo Maior e a 1ª linha medicamentosa?', a: '>= 2 semanas com >= 5 sintomas (incluindo humor deprimido ou anedonia). 1ª linha: ISRS (sertralina, fluoxetina, escitalopram).', tip: 'Avaliar resposta clínica após 4–8 semanas.' },
          { id: 'ps_d_2', topic: 'Ansiedade', q: 'Qual o tratamento de manutenção de 1ª linha no Transtorno do Pânico e TAG?', a: 'ISRS (ou IRSN) associado à terapia cognitivo-comportamental (TCC).', tip: 'Benzodiazepínico apenas como ponte curta pelo risco de dependência.' },
          { id: 'ps_d_3', topic: 'Suicídio', q: 'Qual o principal fator de risco isolado para suicídio consumado?', a: 'Tentativa prévia de suicídio (além de depressão/TAB/etilismo e plano estruturado).', tip: 'Perguntar diretamente sobre ideação suicida NÃO induz o ato e permite intervir.' },
          { id: 'ps_d_4', topic: 'Serotoninérgica', q: 'Como diferenciar Síndrome Serotoninérgica de Síndrome Neuroléptica Maligna?', a: 'Serotoninérgica: início rápido, hiperreflexia, clônus e mioclonias. SNM: rigidez em "cano de chumbo", hiporreflexia e CPK muito elevada.', tip: 'SNM ocorre com antipsicóticos (tratar suspendendo a droga + suporte/dantrolene).' }
        ]
      },
      {
        slug: 'bipolar-litio',
        name: 'Transtorno Bipolar e Lítio',
        cards: [
          { id: 'ps_b_1', topic: 'Bipolar', q: 'Qual a diferença entre mania (TAB I) e hipomania (TAB II)?', a: 'Mania dura >= 7 dias (ou exige internação) com prejuízo grave ou psicose. Hipomania dura >= 4 dias, sem psicose nem internação.', tip: '1 episódio de mania já fecha TAB tipo I.' },
          { id: 'ps_b_2', topic: 'Bipolar', q: 'Por que NÃO usar antidepressivo isolado no Transtorno Bipolar?', a: 'Pelo risco de induzir virada maníaca/hipomaníaca ou ciclagem rápida.', tip: 'Sempre use estabilizador de humor (lítio/valproato) ou antipsicótico atípico (quetiapina).' },
          { id: 'ps_b_3', topic: 'Lítio', q: 'Quais exames pedir antes de iniciar lítio e qual a faixa terapêutica?', a: 'Creatinina/TFG, TSH/T4L, eletrólitos, beta-hCG e ECG (> 40a). Faixa terapêutica: 0,6 a 1,2 mEq/L.', tip: 'Lítio é a droga que mais comprovadamente reduz suicídio no TAB.' },
          { id: 'ps_b_4', topic: 'Lítio', q: 'Quais drogas comuns aumentam o risco de intoxicação por lítio?', a: 'AINEs, diuréticos tiazídicos e IECA/BRA.', tip: 'Intoxicação grave (> 2,5 mEq/L ou sintomas neurológicos graves) indica hemodiálise.' }
        ]
      },
      {
        slug: 'alcool-delirium-intoxicacoes',
        name: 'Abstinência Alcoólica, Delirium e Intoxicações',
        cards: [
          { id: 'ps_a_1', topic: 'Abstinência Alcoólica', q: 'Qual a droga de escolha na abstinência alcoólica e o que dar ANTES da glicose?', a: 'Benzodiazepínico (diazepam; ou lorazepam se hepatopatia grave) + TIAMINA (vitamina B1) sempre antes de infundir glicose.', tip: 'Glicose antes da tiamina pode precipitar Encefalopatia de Wernicke (confusão + ataxia + oftalmoplegia).' },
          { id: 'ps_a_2', topic: 'Delirium', q: 'O que diferencia Delirium de Demência?', a: 'Delirium tem início agudo, curso flutuante (piora à noite), déficit marcante de atenção e alteração do nível de consciência.', tip: 'Prioridade no delirium: tratar a causa orgânica subjacente.' },
          { id: 'ps_a_3', topic: 'Intoxicações', q: 'Qual a tríade da intoxicação por opioides e seu antídoto?', a: 'Miose puntiforme + depressão respiratória + rebaixamento da consciência. Antídoto: Naloxona.', tip: 'Vigiar recorrência porque a meia-vida da naloxona é curta.' },
          { id: 'ps_a_4', topic: 'Intoxicações', q: 'Qual achado no ECG indica gravidade na intoxicação por tricíclicos e qual o antídoto?', a: 'Alargamento de QRS (> 100 ms) e onda R proeminente em aVR. Conduta imediata: bicarbonato de sódio EV.', tip: 'Nunca use flumazenil se suspeita de coingestão de tricíclico (risco de convulsão refratária).' }
        ]
      }
    ]
  },
  {
    slug: 'reumatologia',
    name: 'Reumatologia',
    materias: [
      {
        slug: 'les',
        name: 'Lúpus Eritematoso Sistêmico (LES)',
        cards: [
          { id: 're_l_1', topic: 'LES', q: 'Qual o exame de triagem do LES e quais os 2 anticorpos mais específicos?', a: 'Triagem: FAN. Mais específicos: anti-Sm (mais específico) e anti-dsDNA (associa-se a nefrite lúpica e atividade).', tip: 'Anti-Ro associa-se a lúpus neonatal/BAV congênito; anti-histona ao lúpus farmacoinduzido.' },
          { id: 're_l_2', topic: 'LES', q: 'Qual droga todo paciente com LES deve usar (salvo contraindicação)?', a: 'Hidroxicloroquina (reduz surtos, trombose e mortalidade).', tip: 'Exige acompanhamento oftalmológico periódico (risco de maculopatia).' },
          { id: 're_l_3', topic: 'LES', q: 'Qual o tratamento da nefrite lúpica proliferativa (classes III e IV)?', a: 'Corticoide em dose alta + micofenolato de mofetila ou ciclofosfamida.', tip: 'Na atividade de nefrite lúpica há consumo de C3/C4 e elevação de anti-dsDNA.' },
          { id: 're_l_4', topic: 'SAF', q: 'Quais os critérios clínicos da Síndrome Antifosfolipídeo (SAF)?', a: 'Trombose vascular (arterial/venosa) OU morbidade gestacional (>= 3 abortos precoces, >= 1 óbito fetal >= 10 sem, ou parto < 34 sem por PE grave).', tip: 'Exige positividade persistente de anticoagulante lúpico, anticardiolipina ou anti-beta2-GPI em 2 testes com >= 12 sem.' }
        ]
      },
      {
        slug: 'artrite-reumatoide',
        name: 'Artrite Reumatoide',
        cards: [
          { id: 're_a_1', topic: 'Artrite Reumatoide', q: 'Qual o padrão articular clássico da Artrite Reumatoide?', a: 'Poliartrite simétrica de pequenas articulações (MCF, IFP, punhos), poupando IFD, com rigidez matinal > 1 hora.', tip: 'Acometimento cervical (subluxação atlantoaxial) é emergência em potencial.' },
          { id: 're_a_2', topic: 'Artrite Reumatoide', q: 'Qual o anticorpo mais específico da AR e o DMARD de 1ª escolha?', a: 'Anti-CCP (mais específico que o Fator Reumatoide). DMARD de 1ª escolha: Metotrexato (+ ácido fólico).', tip: 'Antes de iniciar imunobiológico (anti-TNF), sempre rastrear TB latente e hepatites.' },
          { id: 're_a_3', topic: 'Artrite Reumatoide', q: 'O que é a Síndrome de Felty?', a: 'Artrite reumatoide grave de longa data + esplenomegalia + neutropenia.', tip: 'Aumenta muito o risco de infecções bacterianas graves.' },
          { id: 're_a_4', topic: 'Artrite Reumatoide', q: 'Qual a característica do líquido pleural no derrame da Artrite Reumatoide?', a: 'Exsudato com glicose MUITO baixa (< 30 mg/dL) e DHL elevado.', tip: 'Diagnóstico diferencial clássico com empiema.' }
        ]
      },
      {
        slug: 'gota-artrite-septica',
        name: 'Gota, Pseudogota e Artrite Séptica',
        cards: [
          { id: 're_g_1', topic: 'Gota', q: 'Como é o cristal da gota na luz polarizada e o que NÃO fazer na crise aguda?', a: 'Cristais de urato monossódico em agulha com birrefringência NEGATIVA. Na crise: AINE, colchicina ou corticoide; NÃO iniciar nem suspender alopurinol na crise.', tip: 'Ácido úrico sérico pode estar normal durante a crise aguda.' },
          { id: 're_g_2', topic: 'Pseudogota', q: 'Qual o achado radiográfico e microscópico típico da pseudogota?', a: 'Condrocalcinose (menisco/sínfise púbica) e cristais romboides de pirofosfato de cálcio com birrefringência POSITIVA.', tip: 'Acomete muito o joelho de idosos.' },
          { id: 're_g_3', topic: 'Artrite Séptica', q: 'Qual a conduta obrigatória na monoartrite aguda febril?', a: 'Artrocentese diagnóstica imediata antes do antibiótico (leucócitos > 50.000/mm³ com > 75% PMN).', tip: 'Em adulto jovem sexualmente ativo, cobrir também Neisseria gonorrhoeae (ceftriaxona).' },
          { id: 're_g_4', topic: 'Gota', q: 'Qual a meta de ácido úrico no tratamento crônico da gota (alopurinol)?', a: '< 6 mg/dL (ou < 5 mg/dL se houver tofos gotosos).', tip: 'Hidroclorotiazida aumenta ácido úrico; losartana ajuda a reduzir.' }
        ]
      },
      {
        slug: 'vasculites-espondilite',
        name: 'Vasculites e Espondilite Anquilosante',
        cards: [
          { id: 're_v_1', topic: 'Arterite Temporal', q: 'Idoso com cefaleia temporal, claudicação de mandíbula e VHS alto: conduta imediata?', a: 'Iniciar corticoide em dose alta IMEDIATAMENTE (antes mesmo da biópsia) para evitar cegueira irreversível.', tip: 'Associa-se frequentemente à polimialgia reumática.' },
          { id: 're_v_2', topic: 'Vasculites ANCA', q: 'Quais vasculites associam-se a c-ANCA vs p-ANCA?', a: 'c-ANCA: Granulomatose com Poliangeíte (Wegener). p-ANCA: Poliangeíte Microscópica e Churg-Strauss (asma + eosinofilia).', tip: 'Wegener acomete a tríade vias aéreas superiores + pulmão + rim.' },
          { id: 're_v_3', topic: 'Espondilite Anquilosante', q: 'Quais as características da lombalgia inflamatória na espondilite anquilosante?', a: 'Jovem (< 40 anos), início insidioso > 3 meses, piora em repouso/à noite e MELHORA com exercício + rigidez matinal > 30 min.', tip: 'Forte associação com HLA-B27 e uveíte anterior aguda.' },
          { id: 're_v_4', topic: 'Esclerose Sistêmica', q: 'Qual anticorpo marca a forma limitada (CREST) vs difusa da esclerodermia?', a: 'Limitada (CREST): anti-centrômero (risco de hipertensão pulmonar). Difusa: anti-Scl70 (fibrose pulmonar e crise renal esclerodérmica).', tip: 'Crise renal esclerodérmica trata-se com IECA (captopril)!' }
        ]
      }
    ]
  }
];
