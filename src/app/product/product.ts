import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  searchText:string="";
  selectedcategory: string="";

  showDeleteModal=false;
  showEditModal= false;
  selectedId:number=0;
  editData: any={};

  product=[
    {
      productid:1,
      productname:"Coca Cola",
      quantity:300,
      price: 1.50,
      description:"List product coca cola",
      created_date: new Date("2026-04-30"),
      categoryname:"Soft Drink",
      image:"https://trejoy.sg/cdn/shop/products/Slide7_cb16eedc-dd3a-4b92-a459-ab85de5aa628.jpg?v=1662290970&width=1946"
    
    },
    {
      productid:2,
      productname:"ABC",
      quantity:1200,
      price: 3.60,
      description: "List product abc",
      created_date: new Date(),
      categoryname: "Beer",
      image:"https://cdn.s-liquor.com.kh/sliquors3/wp-content/uploads/2024/01/ABC-Singapore-Can-330ml.jpg?strip=all&webp=85&avif=80"
    },
    {
      productid:3,
      productname:"Fanta",
      quantity:888,
      price: 22.33,
      description: "List product fanta",
      created_date: new Date("2026-05-12"),
      categoryname: "Soft Drink",
      image:"https://www.coca-cola.com/content/dam/onexp/kh/en/brands/fanta/kh-en-fanta-orange.png"
    },
    {
      productid:4,
      productname:"Vital",
      quantity:4500,
      price: 3.60,
      description: "List product vita",
      created_date: new Date("2026-04-30"),
      categoryname: "Water",
      image:"https://www.monde-selection.com/wp-content/uploads/2023/04/1038992.png"
    },
    {
      productid:5,
      productname:"Cambodia",
      quantity:7700,
      price: 4.60,
      description: "List product cambodia",
      created_date: new Date("2026-05-20"),
      categoryname: "Water",
      image:"https://www.monde-selection.com/wp-content/uploads/2025/05/1044847.png"
    }
  ];
   // Filter logic
  get filteredProducts() {
    return this.product.filter((p) => {
      const matchSearch =
        p.productname.toLowerCase().includes(this.searchText.toLowerCase()) 
        || p.productid.toString().includes(this.searchText);
      const matchCategory =
        this.selectedcategory === '' || p.categoryname 
        === this.selectedcategory;

      return matchSearch && matchCategory;
    });
  }
  deleteProduct(id:number){
    this.selectedId=id;
    this.showDeleteModal=true;
  }
  confirmDelete(){
    this.product=this.product.filter(
        (p)=> p.productid !== this.selectedId
    );
    this.showDeleteModal=false;
    alert("Product deleted successfully!");
  }
  cancelDelete(){
    this.showDeleteModal=false;
  }
  // create function editProduct
  editProduct(product:any){
    this.editData={...product,
      created_date: new Date(product.created_date)
      .toISOString().split('T')[0]
    };
    this.showEditModal=true;
  }
  // create function updateProduct()
  updateProduct(){
    const index=this.product.findIndex(
        p=> p.productid === this.editData.productid
    );
    if(index !==-1){
      this.product[index]= this.editData;
    }
    this.showEditModal=false;
    alert("Product updated sucessfully!");
  }
}
