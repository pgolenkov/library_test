class PdfController < ApplicationController
  def generate
    # 1. URL для React-страницы
    url = "http://localhost:3000/pdf/preview"
    
    # 2. Директория для PDF
    pdf_path = Rails.root.join("tmp", "test.pdf")
    
    # 3. Генерируем PDF через Ferrum
    browser = Ferrum::Browser.new(
        headless: true,
        timeout: 30,              # Общий таймаут 30 секунд
        process_timeout: 30,      # Таймаут для процесса
        js_errors: false,         # Игнорируем JS ошибки
        pending_connection_errors: false  # Отключаем ошибку ожидания соединений
      )
    browser.go_to(url)
    sleep 10
    browser.pdf(
        path: pdf_path,
        print_background: true,
        timeout: 30000  # Таймаут для PDF 30 секунд
      )
      
    browser.quit
    
    # 4. Ответ пользователю
    render plain: "✅ PDF создан: #{pdf_path}"
  end

  def preview
  end
end
