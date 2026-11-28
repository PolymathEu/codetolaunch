
"use client"

import { motion, type Variants } from "framer-motion"

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.15,
        },
    },
}

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
}

export default function PrivacyPage() {
    return (
        <motion.div
            data-legal="true"
            className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.h1
                variants={itemVariants}
                className="mb-3 text-4xl font-normal leading-tight tracking-[-0.025em]"
            >
                Privacy Policy
            </motion.h1>

            <motion.p
                variants={itemVariants}
                className="mb-10 text-sm text-muted-foreground"
            >
                Last updated: November 5, 2026
            </motion.p>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    What We Collect
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    We collect your email address to deliver your purchase and send product updates.
                    Payment is processed by Polar.sh and we never store your payment details.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    How We Use It
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    Your email is used only to deliver repository access, send product updates,
                    and respond to support requests. We do not sell or share your data with anyone.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    Analytics
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    We use PostHog for anonymous usage analytics to understand how the site is used.
                    No personal data is collected through analytics.
                </p>
            </motion.section>

            <motion.section
                variants={itemVariants}
                className="mb-8"
            >
                <h2 className="mb-3 text-lg font-medium tracking-[-0.015em]">
                    Contact
                </h2>
                <p className="text-base leading-7 text-muted-foreground">
                    To request deletion of your data or ask any privacy question, email{" "}
                    <motion.a
                        href="mailto:z3eiyn@gmail.com"
                        className="underline"
                        whileHover={{ opacity: 0.6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        z3eiyn@gmail.com
                    </motion.a>
                </p>
            </motion.section>
        </motion.div>
    )
}