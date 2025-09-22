import {Component} from '@angular/core';
import {MatDrawer, MatDrawerContainer, MatDrawerContent, MatSidenavModule} from "@angular/material/sidenav";

@Component({
  selector: 'app-drawer',
  imports: [
    MatSidenavModule,
  ],
  templateUrl: './drawer.html',
  styleUrl: './drawer.css'
})
export class Drawer {

}
