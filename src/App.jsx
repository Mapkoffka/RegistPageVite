import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import styles from './App.module.css';

const schema = yup.object({
  email: yup.string().email('Введите корректный email').required('Email обязателен'),
  password: yup.string().min(6, 'Пароль должен быть не менее 6 символов').required('Пароль обязателен'),
  passwordRepeat: yup.string()
    .oneOf([yup.ref('password')], 'Пароли не совпадают')
    .required('Подтвердите пароль'),
}).required();

const RegistrationForm = () => {
  const submitButtonRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    resolver: yupResolver(schema)
  });

  useEffect(() => {
    if (isValid) {
      submitButtonRef.current?.focus();
    }
  }, [isValid]);

  const onSubmit = (data) => {
    console.log(data);
    alert('Регистрация прошла успешно! Проверьте консоль.');
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Регистрация</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={styles.field}>
          <label htmlFor="email">Email:</label><br />
          <input
            id="email"
            {...register('email')}
            className={styles.input}
          />
          {errors.email && <div className={styles.error}>{errors.email.message}</div>}
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Пароль:</label><br />
          <input
            id="password"
            type="password"
            {...register('password')}
            className={styles.input}
          />
          {errors.password && <div className={styles.error}>{errors.password.message}</div>}
        </div>

        <div className={styles.field}>
          <label htmlFor="passwordRepeat">Повторите пароль:</label><br />
          <input
            id="passwordRepeat"
            type="password"
            {...register('passwordRepeat')}
            className={styles.input}
          />
          {errors.passwordRepeat && <div className={styles.error}>{errors.passwordRepeat.message}</div>}
        </div>

        <button
          type="submit"
          disabled={!isValid}
          ref={submitButtonRef}
          className={`${styles.button} ${isValid ? styles.buttonEnabled : styles.buttonDisabled}`}
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;