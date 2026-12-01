import React from 'react';

function HomePage() {
  return (
    <div className="mx-auto max-w-[1000px] p-[30px]">
      <div className="flex min-h-[80vh] flex-col gap-8 rounded-[60px] bg-white p-[30px] text-[#888] md:p-[50px]">
        
        <div className="rounded-[30px] bg-gray-50 p-[30px] md:p-[40px]">
          <h1 className="mb-4 text-3xl font-bold text-black md:text-4xl">
            Стажерский <span className="text-brand">Мега Сайт</span>
          </h1>
          <p className="max-w-[600px] text-base leading-relaxed text-gray-600 md:text-lg">
            Это прото стажерский проект на реакте
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="group rounded-[25px] bg-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              1
            </div>
            <h3 className="mb-2 text-lg font-semibold text-black">Красивый блок</h3>
            <p className="text-sm text-gray-500">
              Этот блок просто существует и радует глаз. Наведите на него и он плавно приподнимется
            </p>
          </div>

          <div className="group rounded-[25px] bg-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              2
            </div>
            <h3 className="mb-2 text-lg font-semibold text-black">Такой-же блок</h3>
            <p className="text-sm text-gray-500">
              Здесь могла быть ваша услуга, но пока это просто красивый элемент интерфейса
            </p>
          </div>

          <div className="group rounded-[25px] bg-gray-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              3
            </div>
            <h3 className="mb-2 text-lg font-semibold text-black">Ещё один блок</h3>
            <p className="text-sm text-gray-500">
              Этот блок тоже красивый и тоже плавает. Устал писать плейсхолдеры
            </p>
          </div>
        </div>

        <div className="mt-auto rounded-[30px] bg-gray-100 p-[30px] text-center">
          <p className="mb-4 text-lg font-medium text-black">
            Хотите посмотреть код?
          </p>
          <p className="mb-6 text-sm text-gray-500">
            У проекта есть git-репозиторий, можете посмотреть что там
          </p>
          <a
            href="https://github.com/sergey12enot-cmd/Mega-Site/tree/main" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 text-white transition-opacity hover:opacity-90"
          >
            <span>Перейти в репозиторий</span>
            <span className="text-lg">→</span>
          </a>
        </div>

        <div className="rounded-[30px] bg-gray-200 p-[30px] text-center text-sm">
          Всё, кончилась страничка. ХИХИ ХАХА
        </div>

      </div>
    </div>
  );
}

export default HomePage;