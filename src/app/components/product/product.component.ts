import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iprod } from 'src/app/model/prodInteface';
import { UuidService } from 'src/app/service/uuid.service'

import Swal from 'sweetalert2';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  ngOnInit(): void {

  }

   trackById(i: number, product: Iprod): string {
      return product.productId
    }

  isInEditMode: boolean = false;

  @ViewChild('prodName') prodNameRef !: ElementRef;
  @ViewChild('prodPrice') prodPriceRef !: ElementRef;
  @ViewChild('prodCategory') prodCategoryRef !: ElementRef;
  @ViewChild('prodImg') prodImgRef !: ElementRef;
  @ViewChild('isAvailable') isAvailableRef !: ElementRef;

  updateId !: string
  productArr: Iprod[] = [
    {
      productId: "1",
      productName: 'Laptop',
      productPrice: 55000,
      productCategory: 'Electronics',
      productImage: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853',
      isAvailable: true
    },
    {
      productId: "2",
      productName: 'Mobile',
      productPrice: 25000,
      productCategory: 'Electronics',
      productImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      isAvailable: true
    },
    {
      productId: "3",
      productName: 'Headphones',
      productPrice: 2500,
      productCategory: 'Accessories',
      productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      isAvailable: true
    },
    {
      productId: "4",
      productName: 'Shoes',
      productPrice: 3000,
      productCategory: 'Fashion',
      productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
      isAvailable: false
    },
    {
      productId: "5",
      productName: 'Wrist Watch',
      productPrice: 4500,
      productCategory: 'Accessories',
      productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
      isAvailable: true
    },
    {
      productId: "6",
      productName: 'Backpack',
      productPrice: 1800,
      productCategory: 'Fashion',
      productImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
      isAvailable: false
    }
  ]

  constructor(private _uuidService: UuidService) {
  }

  onAddProd() {
    let newObj: Iprod = {
      productId: this._uuidService.getuuid(),
      productName: this.prodNameRef.nativeElement.value,
      productPrice: Number(this.prodPriceRef.nativeElement.value),
      productCategory: this.prodCategoryRef.nativeElement.value,
      productImage: this.prodImgRef.nativeElement.value,
      isAvailable: this.isAvailableRef.nativeElement.value === 'yes'
    }

    this.productArr.unshift(newObj)

    this.onReset()

    this._uuidService.snackbar('Product created successfully!!')
  }

  onEditProd(prod: Iprod) {
    this.prodNameRef.nativeElement.value = prod.productName,
      this.prodPriceRef.nativeElement.value = prod.productPrice,
      this.prodCategoryRef.nativeElement.value = prod.productCategory,
      this.prodImgRef.nativeElement.value = prod.productImage,
      this.isAvailableRef.nativeElement.value = prod.isAvailable ? 'yes' : 'no';

    this.isInEditMode = true;

    this.updateId = prod.productId;

  }

  onUpdateProd() {
    let updateObj: Iprod = {
      productId: this.updateId,
      productName: this.prodNameRef.nativeElement.value,
      productPrice: Number(this.prodPriceRef.nativeElement.value),
      productCategory: this.prodCategoryRef.nativeElement.value,
      productImage: this.prodImgRef.nativeElement.value,
      isAvailable: this.isAvailableRef.nativeElement.value === 'yes'
    }

    const updateId = this.productArr.findIndex(u => u.productId === this.updateId)

    this.productArr[updateId] = updateObj;

    this.onReset()

    this._uuidService.snackbar('Product updated successfully!!')

  }

  onDeleteProd(id: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this product!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const deleteInd = this.productArr.findIndex(d => d.productId === id)

        this.productArr.splice(deleteInd, 1)

        this._uuidService.snackbar('Product deleted successfully!!')
      }
    })
  }

  onReset() {
    this.prodNameRef.nativeElement.value = '';
    this.prodPriceRef.nativeElement.value = '';
    this.prodCategoryRef.nativeElement.value = '';
    this.prodImgRef.nativeElement.value = '';
    this.isAvailableRef.nativeElement.value = '';

    this.isInEditMode = false;
  }

}
