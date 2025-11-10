import { Component, OnInit } from '@angular/core';
import { CarrinhoService } from '../../services/carrinho.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css'],
  standalone: true,
  imports: [NgFor, NgIf]
})
export class CarrinhoComponent implements OnInit {
  itens: any[] = [];
  total = 0;

  constructor(private carrinhoService: CarrinhoService) {}

  ngOnInit() {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    this.atualizarCarrinho();
  }

  atualizarCarrinho() {
    this.itens = this.carrinhoService.getItens();
    this.total = this.carrinhoService.getTotalCompra();
  }

  aumentarQuantidade(item: any) {
    this.carrinhoService.adicionarAoCarrinho(item.produto, item.variante, 1);
    this.atualizarCarrinho();
  }

  diminuirQuantidade(item: any) {
    if (item.quantidade > 1) {
      item.quantidade--;
      item.total = item.quantidade * item.variante.preco;
    } else {
      this.removerItem(item);
    }
    this.total = this.carrinhoService.getTotalCompra();
  }

  removerItem(item: any) {
    this.carrinhoService.removerItem(item);
    this.atualizarCarrinho();
  }

  limparCarrinho() {
    this.carrinhoService.limparCarrinho();
    this.atualizarCarrinho();
  }
}
