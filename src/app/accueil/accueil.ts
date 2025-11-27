import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatGridListModule,
    MatTabsModule,
    MatTableModule
  ],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.scss']
})
export class AccueilComponent {
  tiles = [1, 2, 3, 4, 5, 6];
  displayedColumns: string[] = ['position', 'name', 'weight'];
  dataSource = [
    { position: 1, name: 'Ali', weight: 70 },
    { position: 2, name: 'Mouna', weight: 60 }
  ];
}
