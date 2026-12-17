CREATE TYPE "InboxThreadContextType" AS ENUM ('booking', 'order', 'referral', 'application', 'general');
CREATE TYPE "InboxThreadStatus" AS ENUM ('active', 'archived', 'closed');
CREATE TYPE "InboxThreadParticipantRole" AS ENUM ('initiator', 'recipient', 'cc', 'observer');
CREATE TYPE "InboxMessageSenderType" AS ENUM ('user', 'business', 'system');
CREATE TYPE "InboxMessageContentType" AS ENUM ('text', 'image', 'video', 'file', 'audio', 'system');
CREATE TYPE "InboxMessageStatus" AS ENUM ('sending', 'sent', 'delivered', 'read', 'failed');

CREATE TABLE "InboxThread" (
    "id" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "contextType" "InboxThreadContextType" NOT NULL,
    "contextId" TEXT,
    "subject" TEXT NOT NULL,
    "lastMessageAt" TIMESTAMP(3),
    "status" "InboxThreadStatus" NOT NULL DEFAULT 'active',
    "createdAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "InboxThread_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InboxThreadParticipant" (
    "id" TEXT NOT NULL,
    "threadId" TEXT NOT NULL,
    "userId" TEXT,
    "businessId" TEXT,
    "role" "InboxThreadParticipantRole" NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL,
    "lastReadAt" TIMESTAMP(3),
    "muted" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "InboxThreadParticipant_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InboxMessage" (
    "id" TEXT NOT NULL,
    "threadId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "senderType" "InboxMessageSenderType" NOT NULL,
    "content" TEXT NOT NULL,
    "attachments" JSONB NOT NULL,
    "contentType" "InboxMessageContentType" NOT NULL,
    "status" "InboxMessageStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "editedAt" TIMESTAMP(3),
    "deletedAt" TIMESTAMP(3),
    CONSTRAINT "InboxMessage_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InboxMessageReadReceipt" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "readAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "InboxMessageReadReceipt_pkey" PRIMARY KEY ("id")
);
