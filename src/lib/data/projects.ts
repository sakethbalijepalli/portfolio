export type Section = { title: string; text: string[]; code?: { file: string; body: string } };
export type Project = {
  slug: string;
  name: string;
  line: string;
  summary: string;
  try: string;
  stack: string;
  status: string;
  tone: 'pink' | 'yellow' | 'mint' | 'blue' | 'orange';
  repo: string;
  sections: Section[];
};

const gh = 'https://github.com/sakethbalijepalli/';

export const projects: Project[] = [
  {
    slug: 'movie-reservation',
    name: 'Movie reservations',
    line: 'One seat, forty buyers, one ticket',
    summary:
      'A Spring Boot backend for scheduling films and booking seats, built to work through concurrency properly.',
    try: 'Switch each protection on and off and watch what forty simultaneous buyers can do.',
    stack: 'Java 17, Spring Boot 4, PostgreSQL, Spring Security, JWT',
    status: 'Working backend',
    tone: 'pink',
    repo: gh + 'moviereservationsystem',
    sections: [
      {
        title: 'Checking first is not enough',
        text: [
          'The obvious way to book a seat is to check that it is free and then write the booking. Between those two steps, every other buyer can run the same check and get the same answer. The gap is a few milliseconds wide, and a popular film will find it.'
        ]
      },
      {
        title: 'Lock the seat, then look again',
        text: [
          'The service takes a write lock on the seat rows, so requests for the same seat form a queue. The lock alone does not prevent a double booking. It only makes buyers go one at a time. The check that matters is the second one, made while holding the lock.'
        ],
        code: {
          file: 'ReservationService.java, shortened',
          body: `@Transactional
public ReservationResponse createReservation(ReservationRequest request, User currentUser) {
    ...
    List<Seat> lockedSeats = seatRepository.findAllByIdForUpdate(resolvedSeatIds);

    List<Long> booked = reservationSeatRepository.findBookedSeatIdsForShowtime(showtime.getId());
    if (booked.stream().anyMatch(resolvedSeatIds::contains)) {
        throw new SeatNotAvailableException("One or more selected seats are already booked.");
    }
    ...
}`
        }
      },
      {
        title: 'Let the database have the last word',
        text: [
          'Application code changes, and a future code path might forget the lock. A unique constraint on showtime and seat refuses a second row no matter how it arrives. To make that possible the booking row stores the showtime directly, even though it could be reached through the reservation, because a constraint only sees columns in its own table.'
        ],
        code: {
          file: 'schema.sql',
          body: `CONSTRAINT uq_seat_per_showtime UNIQUE (showtime_id, seat_id)`
        }
      },
      {
        title: 'Holding a seat without holding a transaction',
        text: [
          'A booking starts as a three-minute hold with an expiry time. No database transaction stays open while someone finds their card. Confirming is a conditional update that only succeeds if the hold is still pending and still in date, so it cannot race with the job that marks old holds expired.'
        ],
        code: {
          file: 'ReservationRepository.java',
          body: `UPDATE Reservation r SET r.status = 'CONFIRMED'
WHERE r.id = :id AND r.status = 'PENDING' AND r.expiresAt > CURRENT_TIMESTAMP`
        }
      },
      {
        title: 'The bug my own constraint caused',
        text: [
          'The constraint sees rows, not statuses. A hold that expired, or a booking that was cancelled, left its seat row behind. The availability check said the seat was free, and then the database refused to sell it.',
          'The fix runs under the lock that is already held. It expires lapsed holds on the seat, checks who holds it, clears the rows left by expired and cancelled bookings, then inserts. Expiring first matters: if someone is confirming that hold at the same moment, the update waits for them and sees that they won.'
        ],
        code: {
          file: 'The added steps, as SQL',
          body: `UPDATE reservations SET status = 'EXPIRED'
WHERE status = 'PENDING' AND expires_at <= now() AND id IN (...);

DELETE FROM reservation_seats
WHERE showtime_id = ? AND seat_id IN (?)
  AND reservation_id IN (SELECT id FROM reservations
                         WHERE status IN ('EXPIRED', 'CANCELLED'));`
        }
      },
      {
        title: 'Where it stands',
        text: [
          'Every push runs the seat tests against a real PostgreSQL, including forty threads racing for one seat. The rest of the backend is written too, including sign-in with access and refresh tokens, admin reporting and overlap checks for showtimes. That part still needs tests of its own. The project follows a brief from roadmap.sh, and the design decisions are written up in the README.'
        ]
      }
    ]
  },
  {
    slug: 'spacebook',
    name: 'SpaceBook',
    line: 'Rehearsal rooms by the hour',
    summary:
      'A marketplace for renting studios and rehearsal spaces in Indian cities, with hosts, bookings, reviews and UPI payments.',
    try: 'Deliver the same payment twice, then try a wrong amount or a forged signature.',
    stack: 'Java 21, Spring Boot 3.4, Next.js, PostgreSQL, Flyway, Razorpay, Firebase',
    status: 'In development',
    tone: 'mint',
    repo: gh + 'SpaceBook',
    sections: [
      {
        title: 'Payment webhooks arrive when they like',
        text: [
          'Razorpay tells the server about a payment by calling a webhook. The same event can arrive twice, two copies can arrive together, and anyone on the internet can post to the address. The webhook has to confirm a booking once, for the right amount, and ignore everyone who is not Razorpay.'
        ]
      },
      {
        title: 'Four checks, in order',
        text: [
          'The signature is verified against the raw request body before anything is parsed. The booking row is then read with a write lock, so two copies of the event cannot both see it as pending. A booking that is already confirmed is left alone. Last, the captured amount has to equal the amount on the booking, and a missing amount counts as wrong.'
        ],
        code: {
          file: 'WebhookService.java, shortened',
          body: `Optional<Booking> bookingOpt = bookingRepository.findByRazorpayOrderIdForUpdate(orderId);
...
if (booking.getStatus() == BookingStatus.CONFIRMED) {
    log.debug("Booking {} already confirmed; skipping duplicate webhook", booking.getId());
    return;
}
if (payment.amount() == null || payment.amount() != booking.getTotalAmount()) {
    return; // reject
}
booking.setStatus(BookingStatus.CONFIRMED);`
        }
      },
      {
        title: 'The browser does not get to say it paid',
        text: [
          'Checkout also reports back through the guest’s browser, often before the webhook arrives. That route once trusted whatever payment ID it was given. It now checks that the guest owns the booking and that Razorpay’s signature matches the order on file, under the same lock as the webhook. Whichever arrives second finds the booking already confirmed.'
        ]
      },
      {
        title: 'Tell people after it is true',
        text: [
          'Confirmation messages go out only after the transaction commits. If the commit fails, nobody receives a message about a booking that does not exist.'
        ]
      },
      {
        title: 'Where it stands',
        text: [
          'The backend is a single Spring Boot application with more than ninety tests, and Flyway owns the schema. The web app covers search, booking, favourites, reviews, a listing wizard for hosts and an approval queue for admins. It is not open to the public yet.',
          'Bookings that are never paid for have to expire before it can be, because today they hold their slot forever.'
        ]
      }
    ]
  },
  {
    slug: 'ai-fallback',
    name: 'AI provider fallback',
    line: 'When one model goes down, ask the next',
    summary:
      'A Spring Boot service that tries several AI providers in order and returns the first answer it gets.',
    try: 'Take providers down one at a time and see who answers.',
    stack: 'Java, Spring Boot, Spring AI',
    status: 'Complete',
    tone: 'yellow',
    repo: gh + 'SpringAI',
    sections: [
      {
        title: 'Free models disappear without warning',
        text: [
          'Hosted models hit rate limits, change their names and go offline. A service tied to one of them goes offline too. This one treats every provider as something that will fail.'
        ]
      },
      {
        title: 'Expect a provider to be missing',
        text: [
          'Each provider is injected through an ObjectProvider, so the service does not insist that every one is set up. A provider with no model behind it is skipped. The rest are tried in order: Google Gemini, then OpenRouter, which has six free models of its own to rotate through, then a local Ollama model.'
        ],
        code: {
          file: 'ChatService.java, shortened',
          body: `for (String provider : sequence) {
    if (!isProviderAvailable(provider)) continue;
    try {
        return dispatchToProvider(provider, prompt, googleOptions);
    } catch (Exception ex) {
        errors.add(ex);
    }
}
ChatException allFailed = new ChatException("All chat providers failed to generate a response.", null);
errors.forEach(allFailed::addSuppressed);
throw allFailed;`
        }
      },
      {
        title: 'Keep every error',
        text: [
          'If the whole chain fails, the exception carries each provider’s own error as a suppressed exception. The log then shows why all of them failed, and not only the last one.'
        ]
      },
      {
        title: 'Where it stands',
        text: [
          'Chat, search-grounded chat and image generation all work. Image generation has its own chain through Gemini, OpenRouter, Hugging Face and Pollinations. The chain has no memory between requests, so a provider that is down gets tried again every time. A circuit breaker would fix that.'
        ]
      }
    ]
  },
  {
    slug: 'url-shortener',
    name: 'URL shortener',
    line: 'Any link in eight characters',
    summary: 'A small Go service that turns long links into short codes and redirects from them.',
    try: 'Type a link. This page runs the same steps as the Go code and gets the same answer.',
    stack: 'Go, Gin, Redis',
    status: 'Complete',
    tone: 'blue',
    repo: gh + 'go-url-shortener',
    sections: [
      {
        title: 'The same link always gives the same code',
        text: [
          'The code is worked out from the link and the user, with no counter and no random number. Shortening a link twice gives the same result, and two people shortening the same link get different ones.'
        ]
      },
      {
        title: 'From hash to code',
        text: [
          'The service takes a SHA-256 hash of the link and the user ID, keeps the last eight bytes as a number, writes that number in base 58 and takes the first eight characters. Base 58 leaves out 0, O, I and l, because people misread them.'
        ],
        code: {
          file: 'shorturl_generator.go',
          body: `func GenerateShortLink(initialLink string, userId string) string {
    urlHashBytes := sha256Of(initialLink + userId)
    generatedNumber := new(big.Int).SetBytes(urlHashBytes).Uint64()
    finalString := base58Encoded([]byte(fmt.Sprintf("%d", generatedNumber)))
    return finalString[:8]
}`
        }
      },
      {
        title: 'Where it stands',
        text: [
          'It was built to learn Go, and it does its one job. Links live in Redis for six hours. Eight characters leave a small chance that two links share a code, and the service does not check for that yet. The version on this page is tested against the expected codes in the Go repository.'
        ]
      }
    ]
  },
  {
    slug: 'dance-agents',
    name: 'Dance agents',
    line: 'Three agents looking for a stage',
    summary:
      'Three AI agents that find performance opportunities for classical dancers and draft the applications.',
    try: 'Start a run, crash it halfway, then run it again. Then run it once more.',
    stack: 'Python, Google ADK, Gemini, Vertex AI',
    status: 'Runs locally',
    tone: 'orange',
    repo: gh + 'multi-agent-orchestration-adk/tree/main/dance_agent_system',
    sections: [
      {
        title: 'The search takes longer than the application',
        text: [
          'Festivals, sabhas, consulates and universities all book Kuchipudi dancers, and each announces it somewhere different. Finding the openings takes hours before a single application is written.'
        ]
      },
      {
        title: 'One job per agent',
        text: [
          'The first agent searches for opportunities. The second looks for other dancers to work with. The third drafts applications from what the first two found. The run pauses after each of the first two so a person can read the results and steer the next step.'
        ]
      },
      {
        title: 'Never pay for the same step twice',
        text: [
          'Agent runs are slow and cost money, so each one writes its result to a file. Before an agent starts, the system looks for that file. If a run dies halfway, the next one skips the finished work and carries on.',
          'The same rule has a cost. Once all three files exist, a new run does nothing until they are deleted, even if the results are months old. Keying the files to the request would fix it.'
        ],
        code: {
          file: 'main.py, shortened',
          body: `async def run_agent_if_needed(agent_name, agent, message, output_key, ...):
    existing_data = load_state(output_key)
    if existing_data:
        logger.info(f"--- Skipping {agent_name} (Found cached data) ---")
        return existing_data

    runner = runner_cls(agent=agent)
    await runner.run_debug(message, verbose=verbose)
    return load_state(output_key)`
        }
      },
      {
        title: 'Where it stands',
        text: [
          'The full version runs from the terminal, with a profile that carries over between runs. The Vertex AI version runs the same three agents without the pauses, the memory or the ability to resume. Long results are cut at 5,000 characters before they reach the next agent. Summarising them would lose less.'
        ]
      }
    ]
  }
];
