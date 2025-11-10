import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MockService } from '../../services/mock.service';

@Component({
  selector: 'app-cardapio',
  standalone: true,
  imports: [CommonModule, NgFor, DecimalPipe, FormsModule],
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.css'],
})
export class CardapioComponent implements OnInit {
  produtos: any[] = [];
  produtosFiltrados: any[] = [];
  categoriasUnicas: string[] = [];
  filtrosSelecionados: { [key: string]: boolean } = {};
  termoBusca: string = '';
  mostrarFiltros = false;

  constructor(
    private mockService: MockService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    this.produtos = this.mockService.getProdutos();
    this.produtosFiltrados = [...this.produtos];

    // Pegar categorias únicas
    this.categoriasUnicas = [...new Set(this.produtos.map((p) => p.categoria))];

    // Inicializa filtros
    this.categoriasUnicas.forEach((cat) => (this.filtrosSelecionados[cat] = false));

    // ✅ Verifica se veio um filtro na rota
    this.route.queryParams.subscribe((params) => {
      const filtro = params['filtro'];
      if (filtro) {
        // Mapeia filtro amigável para categoria do mock
        const mapa: any = {
          bebidas: ['Bebida quente', 'Bebida fria'],
          doces: ['Doce'],
          salgados: ['Salgado'],
        };

        // Marca as categorias correspondentes
        this.categoriasUnicas.forEach((cat) => {
          this.filtrosSelecionados[cat] = mapa[filtro]?.includes(cat) ?? false;
        });

        this.filtrarProdutos();
      }
    });
  }

  filtrarProdutos() {
    const termo = this.termoBusca.toLowerCase().trim();

    this.produtosFiltrados = this.produtos.filter((produto) => {
      const nome = produto.nome.toLowerCase();
      const categoria = produto.categoria;

      const parecido =
        nome.includes(termo) ||
        this.removerAcentos(nome).includes(this.removerAcentos(termo)) ||
        this.fuzzyMatch(nome, termo);

      const categoriasMarcadas = Object.keys(this.filtrosSelecionados).filter(
        (cat) => this.filtrosSelecionados[cat]
      );

      const categoriaValida =
        categoriasMarcadas.length === 0 || categoriasMarcadas.includes(categoria);

      return parecido && categoriaValida;
    });
  }

  fuzzyMatch(a: string, b: string): boolean {
    if (!b) return true;
    if (a.includes(b)) return true;
    let errors = 0;
    for (let i = 0, j = 0; i < a.length && j < b.length; i++, j++) {
      if (a[i] !== b[j]) errors++;
      if (errors > 2) return false;
    }
    return true;
  }

  removerAcentos(texto: string): string {
    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  verDetalhes(id: number) {
    this.router.navigate(['/produto', id]);
  }
}
