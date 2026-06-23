import 'tek-ms-ds/dist/style.css';
import { Error } from './Error';

const app = document.querySelector<HTMLDivElement>('#app')!;

const error = new Error(app);

error.render({
  errorCode: 'HTTP 503',
  onRetry: () => console.log('retry'),
  onBack: () => console.log('back to cart'),
});
