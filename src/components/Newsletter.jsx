function Newsletter() {
    return (
         <section
      className="flex justify-between items-center py-lg px-2xl rounded-md bg-bg-dark"
    >
      <h2 className="font-heading text-subtitle text-on-dark">
        STAY UPTO DATE ABOUT OUR LATEST OFFERS
      </h2>

      <form className="flex flex-col gap-xs w-form shrink-0">
        <input
          className="py-xs pr-md pl-[calc(var(--spacing-md)+var(--spacing-icon)+var(--spacing-sm))] rounded-pill bg-bg bg-[url('/images/newsletter/mail.svg')] bg-no-repeat bg-position-[var(--spacing-md)_center] bg-size-[var(--spacing-icon)] text-text placeholder:text-text-muted"
          type="email"
          name="email"
          placeholder="Enter your email address"
          aria-label="Email address"
        />
        <button
          className="py-xs px-md rounded-pill bg-bg text-text cursor-pointer hover:opacity-85"
          type="submit"
        >
          Subscribe to Newsletter
        </button>
      </form>
    </section>
    )
}


export default Newsletter