import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  products: any[] = [];
  productForm!: FormGroup;
  editMode: boolean = false;
  editId: string = '';

  constructor(
    private productService: ProductService, 
    private fb: FormBuilder
  ) {
    
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', Validators.required],
      description: ['']
    });

   }

  ngOnInit(): void {
    this.loadProducts();
  }
    loadProducts() {
    this.productService.getProducts().subscribe(res => {
      this.products = res;
    });
  }

  submit() {
    if (this.editMode) {
      this.productService.updateProduct(this.editId, this.productForm.value).subscribe(() => {
        this.resetForm();
        this.loadProducts();
      });
    } else {
      this.productService.addProduct(this.productForm.value).subscribe(() => {
        this.resetForm();
        this.loadProducts();
      });
    }
  }

  edit(product: any) {
    this.editMode = true;
    this.editId = product._id;
    this.productForm.patchValue(product);
  }

  delete(id: string) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }

  resetForm() {
    this.editMode = false;
    this.editId = '';
    this.productForm.reset();
  }
}
