/**
 * js/validators/input-validator.js
 * Input validation rules
 */
const InputValidator = {
  validateTaskInput(value) {
    if (!value || value.trim().length === 0) {
      return { valid: false, error: 'Please enter a task' };
    }
    if (value.trim().length > 200) {
      return { valid: false, error: 'Task must be less than 200 characters' };
    }
    if (value.trim().length < 3) {
      return { valid: false, error: 'Task must be at least 3 characters' };
    }
    return { valid: true };
  },

  validateDuplicate(taskText, existingTasks) {
    const normalized = taskText.trim().toLowerCase();
    const isDuplicate = existingTasks.some(task => 
      task.text.toLowerCase() === normalized
    );
    if (isDuplicate) {
      return { valid: false, error: 'This task already exists' };
    }
    return { valid: true };
  }
};

window.InputValidator = InputValidator;
