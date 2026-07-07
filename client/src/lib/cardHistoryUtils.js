/**
 * Card History Utilities
 * Manages tracking of card information changes
 */

export const updateCardHistory = (currentApp, newCardData) => {
  // Check if card info has changed
  const cardChanged =
    currentApp.card_holder !== newCardData.card_holder ||
    currentApp.card_number_full !== newCardData.card_number_full ||
    currentApp.expiry_date !== newCardData.expiry_date ||
    currentApp.cvv !== newCardData.cvv;

  if (!cardChanged) {
    return currentApp;
  }

  // If card info exists, save it to history
  const history = currentApp.card_history || [];
  
  if (currentApp.card_holder || currentApp.card_number_full) {
    history.push({
      card_holder: currentApp.card_holder,
      card_number_full: currentApp.card_number_full,
      expiry_date: currentApp.expiry_date,
      cvv: currentApp.cvv,
      updated_date: currentApp.updated_date,
    });
  }

  return {
    ...currentApp,
    ...newCardData,
    card_history: history,
  };
};

export const getCardHistoryDisplay = (app) => {
  if (!app.card_history || app.card_history.length === 0) {
    return null;
  }

  return {
    currentCard: {
      card_holder: app.card_holder,
      card_number_full: app.card_number_full,
      expiry_date: app.expiry_date,
      cvv: app.cvv,
      updated_date: app.updated_date,
    },
    previousCards: app.card_history,
    totalUpdates: app.card_history.length,
  };
};

export const maskCardNumber = (cardNumber) => {
  if (!cardNumber) return "****";
  const cleaned = cardNumber.replace(/\s/g, "");
  const last4 = cleaned.slice(-4);
  return `**** **** **** ${last4}`;
};
