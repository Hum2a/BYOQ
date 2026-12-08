import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useAdminSession } from "../admin/use-admin-session";
import { isDemoBuild, sourceRepoUrl } from "../api/demo-mode";
import { createLobby, resumeGuest } from "../live/room-api";
import { EntryFrame } from "../ui/entry-frame";
import { Button, LinkButton, StatusMessage } from "../ui/primitives";

export function HomePage() {
  const admin = useAdminSession();
  const navigate = useNavigate();
  const [hasGame, setHasGame] = useState(false);
  const [hosting, setHosting] = useState(false);
  const [hostNotice, setHostNotice] = useState("");
  const createId = useRef<string | undefined>(undefined);
  const signedIn = admin.state === "ready" && admin.session.signedIn;
  const adminPath = isDemoBuild
    ? signedIn
      ? "/admin"
      : "/"
    : signedIn
      ? "/admin"
      : "/admin/login";
  const adminLabel = isDemoBuild
    ? signedIn
      ? "Open host desk"
      : "Host a demo room"
    : signedIn
      ? "Open admin"
      : "Admin sign in";
  useEffect(() => {
    document.title = "BYOQ · Bring Your Own Questions";
    let active = true;
    void resumeGuest()
      .then((session) => {
        if (active) setHasGame(Boolean(session));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  async function hostDemoRoom() {
    setHosting(true);
    setHostNotice("");
    createId.current ??= crypto.randomUUID();
    try {
      const result = await createLobby(createId.current);
      if ("error" in result) {
        setHostNotice(result.error);
        return;
      }
      createId.current = undefined;
      await navigate(`/admin/rooms/${result.gameId}/live`);
    } catch {
      setHostNotice(
        "We couldn’t confirm the room. Try again; the same request will be reused.",
      );
    } finally {
      setHosting(false);
    }
  }
  return (
    <EntryFrame
      wide
      navigation={
        isDemoBuild ? (
          signedIn ? (
            <Link className="entry-text-link" to={adminPath}>
              {adminLabel}
            </Link>
          ) : (
            <button
              type="button"
              className="entry-text-link"
              disabled={hosting}
              onClick={() => void hostDemoRoom()}
            >
              {hosting ? "Opening…" : "Host a demo room"}
            </button>
          )
        ) : (
          <Link className="entry-text-link" to={adminPath}>
            {adminLabel}
          </Link>
        )
      }
    >
      <div className="home-layout">
        <section className="home-intro">
          <p className="entry-eyebrow">Bring Your Own Questions</p>
          <h1>
            Your questions.
            <br />
            <em>Their phones.</em>
          </h1>
          {isDemoBuild ? (
            <p>
              Public live demo of the example pack. Host a room from this page, then
              join on your phone. No sign-in. Fork it if you want your own questions.
            </p>
          ) : (
            <p>
              One room. Everyone playing. Bring your opinions, your best guesses, and
              your phone.
            </p>
          )}
          {hostNotice ? <StatusMessage>{hostNotice}</StatusMessage> : null}
          {hasGame ? (
            <motion.div
              className="home-return"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <LinkButton to="/play" variant="secondary">
                Return to your game →
              </LinkButton>
            </motion.div>
          ) : null}
        </section>
        <section className="home-ticket skin-panel" aria-label="Your way in">
          <div className="home-ticket-top" aria-hidden="true">
            <p className="home-ticket-number">Q</p>
            <span>Good company · Questionable answers</span>
          </div>
          <div className="home-destination">
            <p className="entry-eyebrow">For everyone in the room</p>
            <h2>Your phone. Your answers.</h2>
            <p>Got the code? Pick a nickname and you’re in.</p>
            <LinkButton to="/join">Join the party →</LinkButton>
          </div>
          <div className="home-kart">
            <div>
              <p className="entry-eyebrow">While you wait</p>
              <h2>Fancy a lap?</h2>
              <p>Drive the kart circuit solo or with CPU bots. No code needed.</p>
            </div>
            <LinkButton to="/kart" variant="secondary">
              Practise kart solo →
            </LinkButton>
          </div>
          <div className="home-kart home-chess">
            <div>
              <p className="entry-eyebrow">While you wait</p>
              <h2>Fancy a game?</h2>
              <p>Play White against the house bot. No code needed.</p>
            </div>
            <LinkButton to="/chess" variant="secondary">
              Practise chess solo →
            </LinkButton>
          </div>
          <div className="home-admin">
            {isDemoBuild ? (
              <>
                <p>Try hosting the example pack.</p>
                {signedIn ? (
                  <Link className="entry-text-link" to={adminPath}>
                    {adminLabel}
                  </Link>
                ) : (
                  <Button disabled={hosting} onClick={() => void hostDemoRoom()}>
                    {hosting ? "Opening…" : "Host a demo room"}
                  </Button>
                )}
                <p>
                  <a className="entry-text-link" href={sourceRepoUrl}>
                    Fork it / Use this template
                  </a>
                </p>
              </>
            ) : (
              <>
                <p>Running the night?</p>
                <Link className="entry-text-link" to={adminPath}>
                  {adminLabel}
                </Link>
              </>
            )}
          </div>
        </section>
      </div>
    </EntryFrame>
  );
}
