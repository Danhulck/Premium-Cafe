import { Component, HostListener, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  searchActive = false;
  searchQuery = '';
  cartCount = 0; // Simulação de contador do carrinho
  private globalClickUnlistener?: () => void;

  constructor(private elRef: ElementRef, private renderer: Renderer2) {}

  toggleSearch(event: Event) {
    event.stopPropagation();
    this.searchActive = !this.searchActive;

    if (this.searchActive) {
      // adiciona listener global para fechar quando clicar em qualquer lugar da página
      this.globalClickUnlistener = this.renderer.listen('document', 'click', (e: Event) => {
        const clickedInside = this.elRef.nativeElement.contains(e.target);
        if (!clickedInside) {
          this.searchActive = false;
          this.removeGlobalClickListener();
        }
      });
    } else {
      this.removeGlobalClickListener();
    }
  }

  onSearchInput(event: Event) {
    // Lógica de busca pode ser implementada aqui
    console.log('Buscando por:', this.searchQuery);
  }

  private removeGlobalClickListener() {
    if (this.globalClickUnlistener) {
      this.globalClickUnlistener();
      this.globalClickUnlistener = undefined;
    }
  }

  // Tecla ESC fecha a busca
  @HostListener('document:keydown.escape')
  onEscape() {
    this.searchActive = false;
    this.removeGlobalClickListener();
  }

  ngOnDestroy() {
    this.removeGlobalClickListener();
  }
}
