interface PhoneNumberParams {
  format?: string;
}

export function phoneNumber({
  format = '+1 (202) 555-01##',
}: PhoneNumberParams = {}): string {
  return format.replaceAll('#', () =>
    Math.floor(Math.random() * 10).toString(),
  );
}
