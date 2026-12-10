export type UnidadeMedida = "m" | "cm";

export type ModoValor = "percentual" | "fixo"; 

export interface ValorFlexivel { 
    modo: ModoValor;
    valor: number;
}

export interface Ferragem {
    nome: string;
    quantidade: number;
    valorUnitario: number;
}

export interface ItemOrcamento {
    id: string;
    nome: string;
    quantidade: number;
    unidade: UnidadeMedida;

    largura: number;
    altura: number;
    profundidade: number;

    precoM2Material: number;

    areaFundoM2?: number;
    precoFundo?: number;

    areaVidroEspelhoM2?: number;
    precoM2VidroEspelho?: number;

    metrosFitaBorda?: number;
    precoMetroFita?: number;

    ferragens: Ferragem[];

}

export interface CustosGerais {
    maoDeObra: ValorFlexivel;
    lucro: ValorFlexivel;
}

export interface ResumoOrcamento {
  areaTotalM2: number;
  totalMaterialPrincipal: number;
  totalAcabamentos: number;
  totalFerragens: number;
  custoProducao: number;
  valorMaoDeObra: number;
  valorLucro: number;
  valorFinal: number;
}