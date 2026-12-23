'use strict';

describe("Function 'checkPassword':", () => {
  const checkPassword = require('./checkPassword');

  it('should be declared', () => {
    expect(checkPassword).toBeInstanceOf(Function);
  });

  it('should return boolean', () => {
    expect(typeof checkPassword('')).toBe('boolean');
  });

  it('should return true for valid passwords (8 to 16 char)', () => {
    expect(checkPassword('Pass1!ab')).toBe(true);
    expect(checkPassword('Password1!')).toBe(true);
    expect(checkPassword('Pass1!abcdefghij')).toBe(true);
  });

  it('should return false for passwords less than 8 characters', () => {
    expect(checkPassword('pass')).toBe(false);
    expect(checkPassword('')).toBe(false);
    expect(checkPassword('Str@ng')).toBe(false);
    expect(checkPassword('Pass1!a')).toBe(false);
  });

  it('should return false for passwords longer than 16 characters', () => {
    expect(checkPassword('Password1!password1')).toBe(false);
  });

  it('should return false for passwords without uppercase letters', () => {
    expect(checkPassword('password1!')).toBe(false);
  });

  it('should return true for valid password without lowercase letters', () => {
    expect(checkPassword('PASSWORD1!')).toBe(false);
  });

  it('should return false for passwords without digits', () => {
    expect(checkPassword('Password!')).toBe(false);
  });

  it('should return false for passwords without special characters', () => {
    expect(checkPassword('Password1')).toBe(false);
  });

  it('should return false for passwords with spaces', () => {
    expect(checkPassword('Pass word1!')).toBe(false);
  });

  it('should return false for passwords with cyrillic letters', () => {
    expect(checkPassword('Пароль1!')).toBe(false);
  });
});
