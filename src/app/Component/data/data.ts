import { Component } from '@angular/core';
import { Logger } from '../../service/logger';

@Component({
  selector: 'app-data',
  imports: [],
  templateUrl: './data.html',
  styleUrl: './data.css'
})
export class Data {
  posts: any[] = [];

  constructor(private logger: Logger) {}

  load() {
    this.logger.loadPosts();
    this.posts = this.logger.posts; 
  }
}
