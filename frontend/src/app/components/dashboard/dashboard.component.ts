import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { WeatherService } from '../../services/weather.service';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  products: any[] = [];
  weather: any = null;

  constructor(
    private productService: ProductService, 
    private weatherService: WeatherService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadWeather();
  }
  loadProducts() {
    this.productService.getProducts().subscribe(res => {
      this.products = res;
    });
  }

  loadWeather() {
    this.weatherService.getWeather().subscribe(res => {
      this.weather = res;
    });
  }
}
