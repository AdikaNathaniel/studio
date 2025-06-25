
'use client';

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { User } from 'lucide-react';

export default function SettingsPage() {
    const { toast } = useToast();

    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your changes have been saved successfully.",
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                title="Settings"
                description="Manage your account settings and set e-mail preferences."
            />
            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                </TabsList>
                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile</CardTitle>
                            <CardDescription>
                                This is how others will see you on the site.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src="https://placehold.co/100x100.png" alt="User avatar" data-ai-hint="person portrait" />
                                    <AvatarFallback>
                                        <User className="h-10 w-10" />
                                    </AvatarFallback>
                                </Avatar>
                                <Button>Change Photo</Button>
                            </div>
                            <div className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" defaultValue="Jane Doe" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" defaultValue="jane.doe@example.com" disabled />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="bio">Bio</Label>
                                    <Textarea id="bio" placeholder="Tell us a little about yourself" defaultValue="I'm a farm owner passionate about using technology to improve agriculture." />
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleSaveChanges}>Save Profile</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="notifications">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notifications</CardTitle>
                            <CardDescription>
                                Choose what you want to be notified about.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-lg font-medium">Email Notifications</h3>
                                <p className="text-sm text-muted-foreground">
                                    Receive emails about your account activity and alerts.
                                </p>
                            </div>
                             <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                                <Label htmlFor="high-severity-alerts" className="flex flex-col space-y-1">
                                    <span>High Severity Alerts</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive an email when a high severity alert is triggered.
                                    </span>
                                </Label>
                                <Switch id="high-severity-alerts" defaultChecked />
                            </div>
                             <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                                <Label htmlFor="node-offline" className="flex flex-col space-y-1">
                                    <span>Node Offline</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Get notified when a node goes offline for more than an hour.
                                    </span>
                                </Label>
                                <Switch id="node-offline" />
                            </div>
                             <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
                                <Label htmlFor="weekly-summary" className="flex flex-col space-y-1">
                                    <span>Weekly Summary</span>
                                    <span className="font-normal leading-snug text-muted-foreground">
                                        Receive a weekly summary of bird activity and system performance.
                                    </span>
                                </Label>
                                <Switch id="weekly-summary" defaultChecked />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleSaveChanges}>Save Preferences</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
