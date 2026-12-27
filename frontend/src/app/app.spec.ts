import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from './app.routes';
import { authInterceptor } from './auth/auth.interceptor';
import { AuthService } from './auth/auth.service';
import { Root } from './root';
import { StudentService } from './services/student';

const API = 'http://localhost:8080/api';

describe('Login and session flow', () => {
  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  async function start() {
    const fixture = TestBed.createComponent(Root);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the login page to a visitor who is not signed in', async () => {
    const { el } = await start();
    expect(TestBed.inject(Router).url).toBe('/login');
    expect(el.querySelector('input[type=password]')).not.toBeNull();
    expect(el.querySelector('app-student-form')).toBeNull();
  });

  it('sends the token after login and signs out on 401', async () => {
    const { fixture } = await start();
    const http = TestBed.inject(HttpTestingController);
    const router = TestBed.inject(Router);

    TestBed.inject(AuthService).login('user@example.com', 'pw').subscribe();
    http.expectOne(`${API}/auth/login`).flush({ token: 't1', email: 'user@example.com', role: 'USER' });
    await router.navigateByUrl('/');
    await fixture.whenStable();

    const load = http.expectOne(`${API}/students`);
    expect(load.request.headers.get('Authorization')).toBe('Bearer t1');
    load.flush('expired', { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();

    expect(TestBed.inject(AuthService).isAuthenticated()).toBe(false);
    expect(router.url).toBe('/login');
  });

  it('reports a duplicate email', () => {
    const service = TestBed.inject(StudentService);
    service
      .save({ fullName: 'Asha Rao', email: 'a@example.com', course: 'Java', age: 20, gender: 'F', phone: '9876543210', marks: 80 })
      .subscribe({ error: () => {} });
    TestBed.inject(HttpTestingController)
      .expectOne(`${API}/students`)
      .flush({}, { status: 409, statusText: 'Conflict' });
    expect(service.toast()?.text).toBe('That email is already registered.');
  });
});
