import { Box, CardBody, CardRoot, Container, Heading, Link, Provider, Stack, Text } from "@indoku/ui"

const sections = [
  {
    id: "tool",
    title: "About the tool",
    content:
      "indokudev-backup is a personal tool used only by its owner to upload encrypted server backups to the owner's own Google Drive.",
  },
  {
    id: "drive-access",
    title: "Google Drive access",
    content: (
      <>
        The tool only accesses files that it creates using the Google Drive <Text as="code" fontFamily="mono" fontSize="sm">drive.file</Text> scope.
      </>
    ),
  },
  {
    id: "data",
    title: "Data and storage",
    content:
      "The tool does not collect, sell, or share any data with third parties. Its access token is stored on the owner's own server.",
  },
]

export default function PrivacyPolicy() {
  return (
    <Provider defaultColorMode="dark">
      <Box bg="bg" color="fg" minH="100vh">
        <Container maxW="4xl" px={{ base: "5", md: "8" }} py={{ base: "8", md: "12" }}>
          <Link href="/" color="fg.muted" fontSize="sm" textDecoration="none" _hover={{ color: "fg" }}>
            ← Back to indokudev.my.id
          </Link>

          <Box as="main" id="main" aria-labelledby="privacy-title">
            <Stack gap={{ base: "8", md: "10" }} py={{ base: "12", md: "16" }}>
              <Stack gap="4" maxW="2xl">
                <Text
                  fontFamily="mono"
                  fontSize="sm"
                  color="fg.muted"
                  letterSpacing="wider"
                  textTransform="uppercase"
                >
                  indokudev-backup
                </Text>
                <Heading
                  as="h1"
                  id="privacy-title"
                  fontSize={{ base: "4xl", md: "6xl" }}
                  lineHeight="1.05"
                  letterSpacing="-0.03em"
                >
                  Privacy Policy
                </Heading>
                <Text fontSize={{ base: "md", md: "lg" }} color="fg.muted">
                  A clear explanation of what this personal backup tool accesses and how its data is handled.
                </Text>
              </Stack>

              <CardRoot overflow="hidden">
                <CardBody p={{ base: "6", md: "10" }}>
                  <Stack gap="0">
                    {sections.map((section) => (
                      <Box
                        key={section.id}
                        as="section"
                        aria-labelledby={`${section.id}-title`}
                        py="6"
                        borderBottomWidth="1px"
                        borderColor="border"
                        _first={{ pt: "0" }}
                      >
                        <Stack gap="2">
                          <Heading as="h2" id={`${section.id}-title`} fontSize="lg" letterSpacing="-0.01em">
                            {section.title}
                          </Heading>
                          <Text color="fg.muted" lineHeight="1.8">
                            {section.content}
                          </Text>
                        </Stack>
                      </Box>
                    ))}

                    <Box as="section" aria-labelledby="revoke-title" pt="6">
                      <Stack gap="2">
                        <Heading as="h2" id="revoke-title" fontSize="lg" letterSpacing="-0.01em">
                          Revoking access
                        </Heading>
                        <Text color="fg.muted" lineHeight="1.8">
                          You can revoke access at any time from your{" "}
                          <Link
                            href="https://myaccount.google.com/permissions"
                            color="accent.fg"
                            textDecoration="underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Google Account permissions page
                          </Link>
                          .
                        </Text>
                      </Stack>
                    </Box>
                  </Stack>
                </CardBody>
              </CardRoot>

              <Box as="footer" borderTopWidth="1px" borderColor="border" pt="6">
                <Text fontSize="sm" color="fg.muted">
                  Questions about this policy?{" "}
                  <Link href="mailto:contact@indokudev.my.id" color="accent.fg" textDecoration="underline">
                    contact@indokudev.my.id
                  </Link>
                </Text>
              </Box>
            </Stack>
          </Box>
        </Container>
      </Box>
    </Provider>
  )
}
