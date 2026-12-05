# AI Usage Documentation

## 1. Introduction

I used AI tools during the development of StockFlow to improve my workflow, explore implementation approaches, identify potential issues, and make the development process more efficient.

However, I did not treat AI generated code as automatically correct. My approach was to understand the requirements first, use AI when it could help, review the suggested implementation, and test the functionality before moving forward.

I also made changes to AI generated solutions whenever they did not fully match the project requirements or the way I wanted the application to work.

## 2. AI Tools Used

  **ChatGPT:** Used for understanding requirements, planning implementation, reviewing logic, debugging, and improving the overall development approach.
  **Cursor / AI Coding Assistant:** Used to assist with writing, updating, and reviewing project code.

## 3. Meaningful Prompts Used

Below are examples of the main tasks and instructions I used with AI during development.

### Prompt 1: Project Structure and Initial Setup

I asked AI to help organize the project using only HTML5, CSS3, and Vanilla JavaScript. I specifically instructed it not to use any frontend frameworks, external databases, or unnecessary dependencies.

The goal was to create a simple, maintainable structure that followed the assessment requirements.

### Prompt 2: Product Management

I asked AI to help implement product management features, including adding, editing, deleting, searching, filtering, sorting, and form validation.

I also emphasized unique SKU validation, proper error messages, and safe handling of user generated content.

### Prompt 3: Inventory Management

I used AI to help implement stock adjustments, low stock thresholds, out of stock detection, and stock movement history.

An important requirement was ensuring that stock could never become negative, even when users attempted invalid adjustments.

### Prompt 4: Order Management

I asked AI to help build the order workflow, including creating orders, checking product availability, deducting stock, updating order status, and handling cancellations.

I specifically focused on preventing insufficient stock orders and ensuring that cancelling an order restores the deducted stock correctly.

### Prompt 5: Dashboard and Activity Tracking

I used AI to help implement dynamic dashboard statistics, recent orders, top selling products, and activity tracking.

I wanted the dashboard to reflect actual application data rather than display hardcoded numbers.

### Additional Prompts

I also used AI to assist with pagination, responsive layout improvements, CSV import/export, low stock alerts, dark mode, and project documentation.

## 4. Examples of AI Generated Code Used

AI assisted code was used in several parts of the application, including:

  LocalStorage based data management.
  Product CRUD operations and validation.
  Inventory adjustment and stock movement logic.
  Order creation, status management, and cancellation.
  Dashboard calculations and reporting.
  Activity logging and pagination.
  CSV import and export functionality.
  Dark mode and low stock alerts.

These implementations were reviewed and adjusted to fit the application's requirements.

## 5. Modifications Made to AI Generated Code

I made several changes after reviewing the generated solutions and testing the actual application.

**1. SKU Validation**

I ensured that SKU values are converted to uppercase and duplicate SKUs are detected without considering letter case.

**2. Stock Validation**

I added proper validation to prevent negative stock values and improved the feedback shown when an invalid adjustment is attempted.

**3. Order Cancellation Logic**

I found that allowing users to select "Cancelled" directly from the general order status dropdown could bypass the stock restoration process.

I changed the workflow so cancellation goes through a dedicated action. This ensures that stock is restored correctly and prevents the same order from restoring stock more than once.

**4. Order Data Consistency**

I improved order handling so that product information and prices are preserved in order snapshots. This helps maintain historical order details even if product information changes later.

**5. CSV Export**

The initial CSV download implementation did not work reliably in the browser. I updated the download handling and improved CSV formatting, including escaping special characters and protecting against spreadsheet formula injection.

## 6. How I Tested AI Generated Code

I tested the application through practical browser interactions and checked whether the implemented features behaved as expected.

Some of the tests I performed include:

  Adding, editing, deleting, searching, and filtering products.
  Checking duplicate SKU validation.
  Refreshing the browser to verify LocalStorage persistence.
  Increasing and decreasing stock.
  Checking low stock and out of stock conditions.
  Attempting stock adjustments that could result in negative stock.
  Creating orders with available products.
  Attempting to create orders with insufficient stock.
  Cancelling orders and checking whether stock was restored.
  Verifying that repeated cancellation does not restore stock twice.
  Checking dashboard statistics against application data.
  Reviewing activity log entries after different actions.
  Importing products from a CSV file, including a category containing a comma.
  Exporting CSV reports and checking the downloaded file.

I also used AI assisted code reviews and static checks to identify potential issues. I treated those checks separately from actual browser testing.

## 7. One Incorrect AI Suggestion and How I Handled It

During order management development, AI initially suggested including "Cancelled" as a normal option in the order status dropdown.

At first, this looked like a reasonable implementation. However, after reviewing the business logic, I realized that changing the status directly would skip the cancellation function responsible for restoring product stock.

That could lead to incorrect inventory data.

I removed "Cancelled" from the general status dropdown and implemented a separate cancellation action. I then tested the cancellation workflow to verify that stock was restored correctly and duplicate cancellation did not cause additional stock restoration.

This was an important reminder that AI generated code needs to be reviewed against the actual business requirements, not just accepted because it appears to work.

## 8. My Approach to Using AI

I see AI as a development assistant, not a replacement for understanding the problem or making technical decisions.

Throughout this project, I tried to keep the implementation aligned with the given requirements, understand the important business logic, and verify the results before considering a feature complete.

My main focus was to use AI to work more efficiently while maintaining control over the code, functionality, and overall quality of the application.