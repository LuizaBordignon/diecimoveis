import type { CustosGerais, ItemOrcamento, ResumoOrcamento, UnidadeMedida, ValorFlexivel,} from "./types";

export function converterParaMetros(valor:number, unidade: UnidadeMedida): number {

    if(unidade === "cm"){
        return valor / 100;
    }
    
    return valor;
    
}

export function calcularAreaItemM2(item: ItemOrcamento): number {
    const largura = converterParaMetros(item.largura, item.unidade);
    const altura = converterParaMetros(item.altura, item.unidade);
    const profundidade = converterParaMetros(item.profundidade, item.unidade);

    const areaFrente = largura * altura;
        
    const areaLaterais = 2 * (altura * profundidade);
    const areaBaseTopo = 2 * (largura * profundidade);

    return (areaFrente + areaLaterais + areaBaseTopo) * item.quantidade;
}

export function calcularValorFlexivel( config: ValorFlexivel, baseCalculo: number ): number {
    if (config.modo === "percentual") {
        return baseCalculo * (config.valor / 100);
    }
    return config.valor;
}

export function calcularOrcamento(itens: ItemOrcamento[], custos: CustosGerais ): ResumoOrcamento {
  let areaTotalM2 = 0;
  let totalMaterialPrincipal = 0;
  let totalAcabamentos = 0;
  let totalFerragens = 0;

  for (const item of itens) {
    const areaItem = calcularAreaItemM2(item);
    areaTotalM2 += areaItem;

    totalMaterialPrincipal += areaItem * item.precoM2Material;

    const fundo = (item.areaFundoM2 ?? 0) * (item.precoFundo ?? 0);
    const vidro =
      (item.areaVidroEspelhoM2 ?? 0) * (item.precoM2VidroEspelho ?? 0);
    const fita = (item.metrosFitaBorda ?? 0) * (item.precoMetroFita ?? 0);

    totalAcabamentos += (fundo + vidro + fita) * item.quantidade;

    for (const ferragem of item.ferragens) {
      totalFerragens +=
        ferragem.quantidade * ferragem.valorUnitario * item.quantidade;
    }
  }

  const custoProducao =
    totalMaterialPrincipal + totalAcabamentos + totalFerragens;

  const valorMaoDeObra = calcularValorFlexivel(custos.maoDeObra, custoProducao);
  const subtotalComMaoDeObra = custoProducao + valorMaoDeObra;

  const valorLucro = calcularValorFlexivel(custos.lucro, subtotalComMaoDeObra);
  const valorFinal = subtotalComMaoDeObra + valorLucro;

  return {
    areaTotalM2,
    totalMaterialPrincipal,
    totalAcabamentos,
    totalFerragens,
    custoProducao,
    valorMaoDeObra,
    valorLucro,
    valorFinal,
  };
}