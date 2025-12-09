import { Component } from '@angular/core';
import { DefaultHeaderComponent } from "../headers/default-header/default-header.component";
import { DefaultFooterComponent } from "../footers/default-footer/default-footer.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-main-layout',
  imports: [DefaultHeaderComponent, DefaultFooterComponent, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css'
})
export class MainLayoutComponent {
}
