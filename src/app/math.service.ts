import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MathService {
  /**
   * Mengembalikan observable yang menyelesaikan penjumlahan a + b
   */
  add(a: number, b: number): Observable<number> {
    return of(a + b);
  }

  /**
   * Mengembalikan observable yang menyelesaikan luas segitiga (0.5 * base * height)
   */
  triangleArea(base: number, height: number): Observable<number> {
    return of(0.5 * base * height);
  }
}
