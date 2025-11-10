import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'; // <-- import Router
import { MockService } from '../../services/mock.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.component.html',
  styleUrls: ['./produto-detalhe.component.css'],
  standalone: true,
  imports: [NgIf, NgFor, FormsModule]
})
export class ProdutoDetalheComponent implements OnInit {
  produto: any;
  varianteSelecionada: any;
  quantidade = 1;
  mensagem = '';
  produtosRecomendados: any[] = []; // <-- NOVO

  constructor(
    private route: ActivatedRoute,
    private router: Router, // <-- NOVO
    private mockService: MockService,
    private carrinhoService: CarrinhoService
  ) {}

  ngOnInit() {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    this.carregarProduto();
  }

  carregarProduto() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.mockService.getProdutoPorId(id);
    this.varianteSelecionada = this.produto?.variantes?.[0];
    this.carregarRecomendados(); // <-- NOVO
  }

  carregarRecomendados() {
    const todos = this.mockService.getProdutos();
    this.produtosRecomendados = todos
      .filter(
        (p) =>
          p.id !== this.produto.id &&
          (p.categoria === this.produto.categoria ||
            p.categoria.includes('Bebida') && this.produto.categoria.includes('Bebida'))
      )
      .slice(0, 4); // Mostra até 4 produtos
  }

  selecionarVariante(v: any) {
    this.varianteSelecionada = v;
  }

  alterarQuantidade(delta: number) {
    this.quantidade = Math.max(1, this.quantidade + delta);
  }

  adicionarAoCarrinho() {
    if (!this.varianteSelecionada) {
      this.mensagem = 'Selecione uma variante antes de adicionar ao carrinho.';
      return;
    }

    this.carrinhoService.adicionarAoCarrinho(
      this.produto,
      this.varianteSelecionada,
      this.quantidade
    );
    this.mensagem = `✅ ${this.quantidade}x ${this.varianteSelecionada.nome} adicionado ao carrinho!`;
  }

  abrirProduto(id: number) {
    this.router.navigate(['/produto', id]).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.carregarProduto(); // Atualiza ao navegar para outro produto
    });
  }
}
