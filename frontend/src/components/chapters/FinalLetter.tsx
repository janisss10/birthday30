import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Box, Button, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function FinalLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Box
      sx={{
        width: "100%",
        boxSizing: "border-box",
        mt: 8,
        mb: 5,
        px: 2,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Stack
        spacing={3}
        sx={{
          width: "100%",
          maxWidth: 620,
          alignItems: "center",
        }}
      >
        {/* Introduction */}
        <Stack spacing={1} sx={{ textAlign: "center" }}>
          <Typography
            sx={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "2rem",
              fontStyle: "italic",
              color: "#171717",
            }}
          >
            Yayyz
          </Typography>

          <Typography sx={{ color: "#666", fontSize: "0.9rem" }}>
            Made it through the whole thing. Here's your bonus content.
          </Typography>
        </Stack>
        {/* Envelope */}
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: "min(100%, 380px)",
            height: 190,
            perspective: 1000,
            mx: "auto",
          }}
        >
          {/* Envelope body */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              borderRadius: "8px",
              background: "#E8DDCC",
              boxShadow: "0 8px 24px rgba(23, 23, 23, 0.08)",
              overflow: "hidden",
            }}
          />

          {/* Envelope side folds */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "#D7C8B5",
              clipPath: "polygon(0 0, 50% 58%, 0 100%)",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "#D1C0AB",
              clipPath: "polygon(100% 0, 50% 58%, 100% 100%)",
            }}
          />

          {/* Bottom fold */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "#DCCDBB",
              clipPath: "polygon(0 100%, 50% 43%, 100% 100%)",
            }}
          />

          {/* Envelope flap */}
          <motion.div
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 3,
              transformOrigin: "top center",
              backfaceVisibility: "hidden",
            }}
          >
            <Box
              sx={{
                width: "100%",
                height: "100%",
                background: "#C9B69F",
                clipPath: "polygon(0 0, 100% 0, 50% 62%)",
              }}
            />
          </motion.div>

          {/* Small envelope label */}
          {!isOpen && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                zIndex: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
                pt: 2,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "1.25rem",
                  fontStyle: "italic",
                  color: "#514638",
                }}
              >
                for you, always.
              </Typography>
            </Box>
          )}
        </Box>
        {/* Letter */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="letter"
              initial={{
                opacity: 0,
                height: 0,
                y: -65,
              }}
              animate={{
                opacity: 1,
                height: "auto",
                y: -25,
              }}
              exit={{
                opacity: 0,
                height: 0,
                y: -45,
              }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                width: "100%",
                maxWidth: 580,
                marginInline: "auto",
                overflow: "hidden",
                position: "relative",
                zIndex: 1,
                alignSelf: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  boxSizing: "border-box",
                  background: "#FBF9F5",
                  border: "1px solid #E8E1D7",
                  borderRadius: "4px",
                  boxShadow: "0 12px 35px rgba(23, 23, 23, 0.07)",
                  px: { xs: 3, sm: 5 },
                  py: { xs: 4, sm: 6 },
                  textAlign: "left",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.16em",
                    color: "#999",
                    textAlign: "center",
                    mb: 3,
                  }}
                >
                  A LITTLE NOTE FOR YOU
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "1.35rem",
                    color: "#171717",
                    mb: 3,
                  }}
                >
                  To my favourite person,
                </Typography>

                <Stack
                  spacing={2.5}
                  sx={{
                    "& > .MuiTypography-root": {
                      color: "#444",
                      fontSize: "0.95rem",
                      lineHeight: 1.9,
                    },
                  }}
                >
                  <Typography>
                    Happy 30th birthday, babe!! And just like that, you've
                    officially entered your thirties. Hope you've enjoyed
                    everything I've planned for you today hehe. We've been
                    together for a year plus now, and I'm really glad I get to
                    celebrate your big 30 with you.
                  </Typography>

                  <Typography>
                    Since you're always the one spoiling me, I thought it's only
                    fair that I spoil you a little extra today. I think I've
                    outdone myself by coding an entire website for your
                    birthday. Weee!
                  </Typography>

                  <Typography>
                    Thank you for always letting me have the first bite whenever
                    we share food, entertaining all my nonsense, and being my
                    personal Mr Google. I really do ask you about anything and
                    everything as though you know it all, but I love how you'll
                    always try your best to answer me, no matter how random my
                    questions are.
                  </Typography>

                  <Typography>
                    Thank you also for being so patient with your hot-headed
                    girlfriend, especially when I suddenly go mute and expect
                    you to magically know what's going on in my head. Being Mr
                    Google apparently comes with mind-reading duties too HAHAHA.
                    I'll try to work on that, but no promises.
                  </Typography>

                  <Typography>
                    Now that you're officially 30,{" "}
                    <Box component="span" sx={{ fontWeight: 600 }}>
                      may your salary go up, your stress go down, and your
                      tolerance for my nonsense remain the same.
                    </Box>{" "}
                    Most importantly, please earn big big so I can retire early.
                    No pressure though, just a very reasonable birthday wish
                    hehe.
                  </Typography>

                  <Typography>
                    Please don't grow old too quickly okay!! We still have so
                    many places to travel to, theme parks to visit and crazy
                    roller coasters to go on. Cannot be only 30 and start
                    telling me your heart cannot take these rides anymore
                    HAHAHA.
                  </Typography>

                  <Typography>
                    Also, manifesting that we'll still get to choose a good unit
                    for our future home. Can't wait to have a place of our own
                    and do all the little everyday things together. Just imagine
                    how much more I can annoy you when we live together hehe.
                  </Typography>

                  <Typography>
                    As much as I enjoy bullying you, I really do feel very lucky
                    to have you as my boyfriend. I may not always say it, but I
                    hope you know how much I love and appreciate you. I hope
                    I've made you feel as loved today as you always make me
                    feel.
                  </Typography>

                  <Typography>
                    I'm really happy that I get to be part of this next chapter
                    of your life. Can't wait to celebrate many more birthdays
                    with you, make more memories together and grow old with you.
                    Although you've already got a head start on that hehe.
                  </Typography>

                  <Typography>
                    Hopefully, I've made turning 30 a little less painful for
                    you.
                  </Typography>

                  <Typography>
                    Happy birthday again, babe. I love you so so much. ❤️
                  </Typography>
                </Stack>

                {/* Sign-off */}
                <Box sx={{ mt: 5 }}>
                  <Typography
                    sx={{
                      color: "#666",
                      fontSize: "0.9rem",
                      mb: 0.5,
                    }}
                  >
                    Yours, always,
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "1.8rem",
                      fontStyle: "italic",
                      color: "#171717",
                    }}
                  >
                    Janis
                  </Typography>

                  <Typography
                    sx={{
                      mt: 2.5,
                      fontFamily: "Cormorant Garamond, serif",
                      fontSize: "1rem",
                      fontStyle: "italic",
                      color: "#777",
                      lineHeight: 1.6,
                    }}
                  >
                    P.S. The early retirement plan is not a joke.
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mt: 3,
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.7}
                    sx={{
                      height: 22,
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "0.95rem",
                        lineHeight: 1,
                        color: "#514638",
                      }}
                    >
                      J
                    </Typography>
                    <FavoriteIcon
                      sx={{
                        fontSize: "0.7rem",
                        color: "#B77B78",
                        transform: "translateY(1px)",
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "0.95rem",
                        lineHeight: 1,
                        color: "#514638",
                      }}
                    >
                      Z
                    </Typography>
                  </Stack>
                </Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open / close button */}
        <Button
          onClick={() => setIsOpen((prev) => !prev)}
          disableElevation
          sx={{
            mt: isOpen ? -1 : 0,
            px: 2.5,
            py: 0.8,
            minWidth: "auto",
            alignSelf: "center",
            borderRadius: "999px",
            backgroundColor: "#171717",
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 400,
            letterSpacing: "0.02em",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#333",
            },
          }}
        >
          {isOpen ? "Close" : "Reveal"}
        </Button>
      </Stack>
    </Box>
  );
}
