import { Component } from '@angular/core';
import { Service } from '../service';
import { ToastService } from '../toast.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './list.html',
  styleUrls: ['./list.scss'],
})
export class List {
  items: any[] = [];

  constructor(private service: Service, private toast: ToastService) {}

  ngOnInit() {
    this.service.getAll().subscribe({
      next: (data: any[]) => {
        this.items = data.map(item => ({
          ...item,
          image: item.image || 'https://via.placeholder.com/80x60?text=No+Image'
        }));
      },
      error: (err) => {
        this.toast.success('Lấy dữ liệu thất bại');
        console.error(err);
      },
    });
  }

  onDelete(id: any) {
    if (window.confirm('Bạn có chắc muốn xóa?')) {
      this.service.delete(id).subscribe({
        next: () => {
          this.items = this.items.filter(item => item.id !== id);
          this.toast.success('Xóa thành công');
        },
        error: () => {
          this.toast.success('Xóa thất bại');
        },
      });
    }
  }

  trackById(index: number, item: any) {
    return item.id;
  }
}
