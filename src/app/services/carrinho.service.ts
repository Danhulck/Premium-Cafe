import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  private itens: any[] = [];

  adicionarAoCarrinho(produto: any, variante: any, quantidade: number) {
    const existente = this.itens.find(
      i => i.produto.id === produto.id && i.variante.nome === variante.nome
    );

    if (existente) {
      existente.quantidade += quantidade;
      existente.total = existente.quantidade * existente.variante.preco;
    } else {
      this.itens.push({
        produto,
        variante,
        quantidade,
        total: quantidade * variante.preco
      });
    }
  }

  getItens() {
    return this.itens;
  }

  getTotalCompra() {
    return this.itens.reduce((acc, item) => acc + item.total, 0);
  }

  limparCarrinho() {
    this.itens = [];
  }

  removerItem(item: any) {
    this.itens = this.itens.filter(i =>
      !(i.produto.id === item.produto.id && i.variante.nome === item.variante.nome)
    );
  }
}
