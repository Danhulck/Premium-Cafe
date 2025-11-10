// src/app/services/mock.service.ts
import { Injectable } from '@angular/core';
import { MOCK_PRODUTOS } from '../mocks/produtos.mock';

@Injectable({
  providedIn: 'root'
})
export class MockService {
  private produtos = MOCK_PRODUTOS;

  getProdutos() {
    return this.produtos;
  }

  getProdutoPorId(id: number) {
    return this.produtos.find(p => p.id === id);
  }
}
