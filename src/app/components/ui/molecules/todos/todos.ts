import {Component, Input} from '@angular/core';
import {Card, CardModule} from 'primeng/card';
import {Button, ButtonModule} from 'primeng/button';

@Component({
  selector: 'app-todos',
  imports: [
    CardModule,
    ButtonModule
  ],
  templateUrl: './todos.html',
  styleUrl: './todos.css'
})
export class Todos {
  @Input('name') name: string = '';
}
