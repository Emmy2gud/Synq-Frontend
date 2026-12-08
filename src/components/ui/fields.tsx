import type { ComponentProps, CSSProperties, ReactNode } from 'react'
import { Icon, type IconComponentName } from '@/components/ui/Icon'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

export const controlClass =
  'h-9 w-full rounded-lg border border-line-strong bg-canvas px-3 text-[13px] text-ink shadow-none placeholder:text-ink-dim transition-colors hover:border-line-strong focus-visible:border-violet focus-visible:ring-2 focus-visible:ring-violet/25 focus-visible:outline-hidden aria-invalid:border-danger-text/60 aria-invalid:ring-danger-text/20'

const labelClass = 'text-[12px] font-medium leading-4 text-ink-muted'

type FieldProps = {
  label: string
  htmlFor?: string
  hint?: string
  error?: string
  children: ReactNode
  className?: string
  optional?: boolean
}

export function Field({ label, htmlFor, hint, error, children, className, optional }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={htmlFor} className={labelClass}>
        {label}
        {optional && <span className="text-ink-dim"> (optional)</span>}
      </Label>
      {children}
      {error ? (
        <p role="alert" className="text-[12px] leading-4 text-danger-text">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] leading-4 text-ink-dim">{hint}</p>
      ) : null}
    </div>
  )
}

type InputFieldProps = Omit<FieldProps, 'children'> & { id: string }

export function TextField({
  label,
  id,
  optional,
  error,
  hint,
  className,
  ...props
}: InputFieldProps & ComponentProps<'input'>) {
  return (
    <Field label={label} htmlFor={id} optional={optional} error={error} hint={hint} className={className}>
      <Input id={id} className={controlClass} aria-invalid={error ? true : undefined} {...props} />
    </Field>
  )
}

export function TextAreaField({
  label,
  id,
  optional,
  error,
  hint,
  className,
  ...props
}: InputFieldProps & ComponentProps<'textarea'>) {
  return (
    <Field label={label} htmlFor={id} optional={optional} error={error} hint={hint} className={className}>
      <Textarea
        id={id}
        className={cn(controlClass, 'h-auto min-h-[88px] resize-none py-2.5 align-top leading-5')}
        style={{ display: 'block', fieldSizing: 'fixed' } as CSSProperties}
        aria-invalid={error ? true : undefined}
        {...props}
      />
    </Field>
  )
}

type SelectFieldProps = {
  label: string
  id: string
  value: string
  onValueChange: (value: string) => void
  options: string[]
  placeholder?: string
  className?: string
  icon?: IconComponentName
}

export function SelectField({
  label,
  id,
  value,
  onValueChange,
  options,
  placeholder,
  className,
  icon,
}: SelectFieldProps) {
  return (
    <Field label={label} htmlFor={id} className={className}>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger
          id={id}
          className={cn(controlClass, 'justify-between gap-2 text-left [&_svg]:size-4')}
          aria-label={label}
        >
          {icon && <Icon name={icon} size={16} className="text-ink-dim" />}
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className="border border-line-strong bg-surface text-ink shadow-2xl shadow-black/60">
          {options.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="py-2 text-[13px] focus:bg-surface-2 focus:text-ink data-highlighted:bg-surface-2"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}
