import { useForm } from 'react-hook-form'

export default function SignupForm () {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='w-full max-w-sm mx-auto space-y-4 bg-white p-6 rounded-2xl shadow'
    >
      <h2 className='text-xl font-semibold text-center'>Crear cuenta</h2>

      {/* Nombre */}
      <div>
        <label className='block text-sm mb-1'>Nombre</label>
        <input
          className='w-full border rounded-lg p-2'
          placeholder='Tu nombre'
          {...register('name', {
            required: 'El nombre es obligatorio',
            minLength: { value: 2, message: 'Mínimo 2 caracteres' },
          })}
        />
        {errors.name && (
          <p className='text-sm text-red-600 mt-1'>{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className='block text-sm mb-1'>Email</label>
        <input
          className='w-full border rounded-lg p-2'
          placeholder='tucorreo@ejemplo.com'
          type='email'
          {...register('email', {
            required: 'El email es obligatorio',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Formato de email inválido',
            },
          })}
        />
        {errors.email && (
          <p className='text-sm text-red-600 mt-1'>{errors.email.message}</p>
        )}
      </div>

      {/* Contraseña */}
      <div>
        <label className='block text-sm mb-1'>Contraseña</label>
        <input
          className='w-full border rounded-lg p-2'
          type='password'
          placeholder='Mínimo 6 caracteres'
          {...register('password', {
            required: 'La contraseña es obligatoria',
            minLength: { value: 6, message: 'Mínimo 6 caracteres' },
          })}
        />
        {errors.password && (
          <p className='text-sm text-red-600 mt-1'>
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Checkbox */}
      <div className='flex items-center gap-2'>
        <input
          id='terms'
          type='checkbox'
          className='size-4'
          {...register('terms', {
            required: 'Debes aceptar los términos',
          })}
        />
        <label htmlFor='terms' className='text-sm'>
          Acepto los términos y condiciones
        </label>
      </div>
      {errors.terms && (
        <p className='text-sm text-red-600 -mt-2'>{errors.terms.message}</p>
      )}

      {/* Botón */}
      <button
        type='submit'
        disabled={isSubmitting}
        className='w-full rounded-xl p-2 font-medium bg-black text-white disabled:opacity-50'
      >
        {isSubmitting ? 'Enviando...' : 'Crear cuenta'}
      </button>

      {isSubmitSuccessful && (
        <p className='text-sm text-green-700 text-center'>
          ¡Formulario enviado!
        </p>
      )}
    </form>
  )
}
