// Данные нового пользователя для регистрации.
// Email уникален при каждом вызове, поэтому тест можно запускать много раз подряд.
export function createUserData() {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    firstName: 'Студент',
    lastName: 'Тестов',
    email: `student.${suffix}@example.com`,
    // Требования формы: от 8 символов, строчные и заглавные буквы, цифры.
    password: `Passw0rd${suffix.slice(-4)}`,
  };
}
