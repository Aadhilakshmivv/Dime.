export const generateGPayLink = (vpa, name, amount) => {
  // pa: Virtual Payment Address (UPI ID)
  // pn: Payee Name
  // am: Amount
  // cu: Currency (INR)
  return `upi://pay?pa=${vpa}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;
};