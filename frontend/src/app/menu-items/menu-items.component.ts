import { Component, OnInit } from '@angular/core';
import { MenuItems } from '../models/menu-items';
import { MenuItemsService } from '../services/menu-items.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-menu-items',
  templateUrl: './menu-items.component.html',
  styleUrls: ['./menu-items.component.css']
})
export class MenuItemsComponent implements OnInit {
  menuItems: MenuItems[] = [];
  name: string = '';
  description: string = '';
  category: string = '';
  price: number | null = null;
  avilable: boolean = true;
  editMenuItemId: number | null = null;
  showMenuItemForm: boolean = false;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private menuItemsService: MenuItemsService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadMenuItems();
  }

  loadMenuItems(): void {
    this.loading = true;
    this.errorMessage = '';

    this.menuItemsService.getMenuItems().subscribe({
      next: (menuItems: MenuItems[]) => {
        this.menuItems = menuItems;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load menu items:', error);
        this.errorMessage = 'Could not load menu items.';
        this.loading = false;
      }
    });
  }

  saveMenuItem(): void {
    if (this.price === null) return;

    if (this.editMenuItemId === null) {
      const item = {
        name: this.name,
        description: this.description,
        category: this.category,
        price: this.price,
        avilable: true
      };

      this.menuItemsService.createMenuItem(item).subscribe({
        next: () => {
          this.clearForm();
          this.loadMenuItems();
        },
        error: (error) => {
          console.error('Failed to create menu item:', error);
          this.errorMessage = 'Could not create menu item.';
        }
      });
    } else {
      const item: MenuItems = {
        id: this.editMenuItemId,
        name: this.name,
        description: this.description,
        category: this.category,
        price: this.price,
        avilable: this.avilable
      };

      this.menuItemsService.updateMenuItem(this.editMenuItemId, item).subscribe({
        next: () => {
          this.clearForm();
          this.loadMenuItems();
        },
        error: (error) => {
          console.error('Failed to update menu item:', error);
          this.errorMessage = 'Could not update menu item.';
        }
      });
    }
  }

  editMenuItem(item: MenuItems): void {
    this.showMenuItemForm = true;
    this.editMenuItemId = item.id;
    this.name = item.name;
    this.description = item.description;
    this.category = item.category;
    this.price = item.price;
    this.avilable = item.avilable;
  }

  deleteMenuItem(id: number): void {
    this.menuItemsService.deleteMenuItem(id).subscribe({
      next: () => this.loadMenuItems(),
      error: (error) => {
        console.error('Failed to delete menu item:', error);
        this.errorMessage = 'Could not delete menu item.';
      }
    });
  }

  changeAvailability(id: number, availability: boolean): void {
    this.menuItemsService.updateAvailability(id, availability).subscribe({
      next: () => this.loadMenuItems(),
      error: (error) => {
        console.error('Failed to update menu item availability:', error);
        this.errorMessage = 'Could not update menu item availability.';
      }
    });
  }

  clearForm(): void {
    this.name = '';
    this.description = '';
    this.category = '';
    this.price = null;
    this.avilable = true;
    this.editMenuItemId = null;
    this.showMenuItemForm = false;
  }

  getImageForItem(item: MenuItems): string {
    if (item.name === 'Margherita Pizza') return 'assets/images/menu/margherita-pizza.jpg';
    if (item.name === 'Pepperoni Pizza') return 'assets/images/menu/pepperoni-pizza.jpg';
    if (item.name === 'Chicken Ranch Pizza') return 'assets/images/menu/chicken-ranch-pizza.jpg';
    if (item.name === 'BBQ Chicken Pizza') return 'assets/images/menu/bbq-chicken-pizza.jpg';
    if (item.name === 'Alfredo Pasta') return 'assets/images/menu/alfredo-pasta.jpg';
    if (item.name === 'Chicken Pesto Pasta') return 'assets/images/menu/chicken-pesto-pasta.jpg';
    if (item.name === 'Spaghetti Bolognese') return 'assets/images/menu/spaghetti-bolognese.jpg';
    if (item.name === 'Classic Beef Burger') return 'assets/images/menu/classic-beef-burger.jpg';
    if (item.name === 'Double Cheese Burger') return 'assets/images/menu/double-cheese-burger.jpg';
    if (item.name === 'Grilled Chicken') return 'assets/images/menu/grilled-chicken.jpg';
    if (item.name === 'Ribeye Steak') return 'assets/images/menu/ribeye-steak.jpg';
    if (item.name === 'Caesar Salad') return 'assets/images/menu/caesar-salad.jpg';
    if (item.name === 'French Fries') return 'assets/images/menu/french-fries.jpg';
    if (item.name === 'Mozarella Sticks') return 'assets/images/menu/mozarella-sticks.jpg';
    if (item.name === 'Pepsi') return 'assets/images/menu/pepsi.jpg';
    if (item.name === 'Fresh Orange Juice') return 'assets/images/menu/fresh-orange-juice.jpg';
    if (item.name === 'Mango Juice') return 'assets/images/menu/mango-juice.jpg';
    if (item.name === 'Mineral Water') return 'assets/images/menu/mineral-water.jpg';
    if (item.name === 'Tiramisu') return 'assets/images/menu/tiramisu.jpg';
    if (item.name === 'Chocolate Cake') return 'assets/images/menu/chocolate-cake.jpg';
    if (item.name === 'Chicken Burger') return 'assets/images/menu/chicken-burger.jpg';
    return '';
  }
}
