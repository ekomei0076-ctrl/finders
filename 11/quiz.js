function getMonthName(monthNumber) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  if (monthNumber < 1 || monthNumber > 12 || !Number.isInteger(monthNumber)) {
    return 'Invalid Month';
  }

  return months[monthNumber - 1];
}

module.exports = getMonthName;
