from django.test import TestCase
from django.contrib.auth.models import User
from django.urls import reverse


class RegisterViewTests(TestCase):
    def test_register_creates_user_logs_in_and_redirects(self):
        response = self.client.post(reverse('register'), {
            'username': 'bakerycustomer',
            'password1': 'ValidPass!2026x',
            'password2': 'ValidPass!2026x',
        })

        user = User.objects.get(username='bakerycustomer')
        self.assertEqual(response.status_code, 302)
        self.assertEqual(response['Location'], reverse('pagina001'))
        self.assertEqual(self.client.session['_auth_user_id'], str(user.pk))

    def test_register_renders_bound_form_when_passwords_do_not_match(self):
        response = self.client.post(reverse('register'), {
            'username': 'bakerycustomer',
            'password1': 'ValidPass!2026x',
            'password2': 'DifferentPass!2026',
        })

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.context['form'].is_bound)
        self.assertIn('password2', response.context['form'].errors)
        self.assertEqual(
            response.context['form'].errors['password2'],
            ['As senhas não coincidem.'],
        )
        self.assertFalse(User.objects.filter(username='bakerycustomer').exists())
